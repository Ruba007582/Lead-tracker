// src/hooks/useLeads.js
import { useState, useEffect } from 'react';
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc,
  doc, onSnapshot, serverTimestamp, writeBatch
} from 'firebase/firestore';
import { db } from '../firebase';
import { INITIAL_LEADS } from '../data/leads';

const COLLECTION = 'leads';

export function useLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, COLLECTION),
      (snap) => {
        if (snap.empty) {
          // Seed initial leads if collection is empty
          seedLeads();
        } else {
          const data = snap.docs.map(d => ({ ...d.data(), firestoreId: d.id }));
          data.sort((a, b) => a.rank - b.rank);
          setLeads(data);
          setLoading(false);
        }
      },
      (err) => {
        console.error(err);
        // Fallback to local data if Firebase not configured
        setLeads(INITIAL_LEADS);
        setLoading(false);
        setError('Firebase not configured — using local data. Add your Firebase config to src/firebase.js');
      }
    );
    return () => unsub();
  }, []);

  async function seedLeads() {
    try {
      const batch = writeBatch(db);
      INITIAL_LEADS.forEach(lead => {
        const ref = doc(collection(db, COLLECTION));
        batch.set(ref, { ...lead, createdAt: serverTimestamp() });
      });
      await batch.commit();
    } catch (e) {
      setLeads(INITIAL_LEADS);
      setLoading(false);
    }
  }

  async function updateLead(firestoreId, updates) {
    if (!firestoreId) {
      // Local mode
      setLeads(prev => prev.map(l => l.id === updates.id ? { ...l, ...updates } : l));
      return;
    }
    try {
      await updateDoc(doc(db, COLLECTION, firestoreId), { ...updates, updatedAt: serverTimestamp() });
    } catch (e) {
      setLeads(prev => prev.map(l => l.firestoreId === firestoreId ? { ...l, ...updates } : l));
    }
  }

  async function addLead(lead) {
    const newLead = { ...lead, id: `lead_${Date.now()}`, createdAt: new Date().toISOString(), status: 'new', emailSent: false, whatsappSent: false };
    try {
      await addDoc(collection(db, COLLECTION), { ...newLead, createdAt: serverTimestamp() });
    } catch (e) {
      setLeads(prev => [...prev, newLead]);
    }
  }

  async function deleteLead(lead) {
    if (lead.firestoreId) {
      try {
        await deleteDoc(doc(db, COLLECTION, lead.firestoreId));
        return;
      } catch (e) {}
    }
    setLeads(prev => prev.filter(l => l.id !== lead.id));
  }

  return { leads, loading, error, updateLead, addLead, deleteLead };
}
