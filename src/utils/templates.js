// src/utils/templates.js

const CATEGORY_SOLUTIONS = {
  Gym: [
    "Gym website with online membership enquiry",
    "Free trial booking form",
    "Trainer profile and class schedule page",
    "WhatsApp lead capture automation"
  ],
  Salon: [
    "Salon booking website",
    "Service menu with pricing",
    "Appointment reminder system",
    "Instagram and WhatsApp enquiry integration"
  ],
  Clinic: [
    "Clinic website with appointment booking",
    "Doctor profile pages",
    "Patient enquiry form",
    "Google SEO for local patients"
  ],
  Education: [
    "Institute website with admission enquiry form",
    "Course and fee details page",
    "Parent WhatsApp enquiry system",
    "Student lead management"
  ],
  Cafe: [
    "Cafe website with digital menu",
    "QR menu system",
    "Online table/event enquiry",
    "Google review showcase"
  ],
  Hotel: [
    "Hotel website redesign",
    "Direct room booking enquiry",
    "Gallery and room details page",
    "Review and WhatsApp support system"
  ],
  "Real Estate": [
    "Property listing website",
    "Lead CRM system",
    "WhatsApp enquiry automation",
    "EMI calculator and property detail pages"
  ]
};

export function generateEmailTemplate(lead, companyInfo) {
  const solutions = CATEGORY_SOLUTIONS[lead.category] || companyInfo.services;

  const subjectLines = {
    Gym: `Grow ${lead.name} with Online Trial Booking & Gym Website`,
    Salon: `Get More Salon Appointments for ${lead.name}`,
    Clinic: `Help More Patients Find ${lead.name} Online`,
    Education: `Get More Student Enquiries for ${lead.name}`,
    Cafe: `Turn ${lead.name}'s Online Visitors Into Customers`,
    Hotel: `Increase Direct Bookings for ${lead.name}`,
    "Real Estate": `Get More Property Leads for ${lead.name}`
  };

  const subject = subjectLines[lead.category] || `Digital Growth Idea for ${lead.name}`;

  const problems = lead.problems?.slice(0, 3).map(p => `• ${p}`).join("\n") || "• Low online presence\n• Missing lead capture system";

  const solutionList = solutions.map(s => `✅ ${s}`).join("\n");

  const body = `Hi ${lead.name} Team,

I’m Ruban from ${companyInfo.name}, Chennai.

I found ${lead.name} online and noticed your business has strong potential with ${lead.rating}⭐ rating and ${lead.reviews} Google reviews.

But I also noticed some digital gaps:

${problems}

These small gaps can reduce calls, enquiries, bookings, and customer trust.

We help businesses like gyms, salons, cafes, clinics, hotels, education centres, and real estate agencies get more customers through websites, SaaS tools, automation, and lead systems.

For ${lead.name}, we can help with:

${solutionList}

Why this can help:
✅ More calls and WhatsApp enquiries
✅ Better Google presence
✅ Professional business image
✅ Easy customer booking/enquiry system
✅ More leads without manual follow-up

I can give you a FREE 30-minute consultation and show what can be improved for your business.

You can contact me here:

📞 Call / WhatsApp: ${companyInfo.phone}
📧 Email: ${companyInfo.email}
🌐 Website: ${companyInfo.website}

Regards,
Ruban
${companyInfo.name}
${companyInfo.location}`;

  return { subject, body };
}

export function generateWhatsAppTemplate(lead, companyInfo) {
  const solutions = CATEGORY_SOLUTIONS[lead.category] || companyInfo.services;
  const mainSolution = solutions[0];

  return `Hi 👋

I’m Ruban from *${companyInfo.name}*, Chennai.

I found *${lead.name}* online — ${lead.rating}⭐ rating with ${lead.reviews} reviews is really good.

But I noticed one thing: *${lead.problems?.[0] || "your online lead system can be improved"}*.

We help businesses like gyms, salons, cafes, clinics, hotels, education centres, and real estate agencies get more customers online.

For *${lead.name}*, we can help with:

✅ ${mainSolution}
✅ Website / app / SaaS solution
✅ WhatsApp enquiry integration
✅ Google SEO support
✅ Lead management system

I can give a *FREE 30-minute consultation* and show what can be improved for your business.

📞 Call / WhatsApp: ${companyInfo.phone}
📧 Email: ${companyInfo.email}
🌐 Website: ${companyInfo.website}

Regards,
Ruban
*${companyInfo.name}*`;
}