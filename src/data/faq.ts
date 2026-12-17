import { site } from "@/lib/site";

export const faqs: { q: string; a: string }[] = [
  {
    q: "How do I book a Ti-Net engineer?",
    a: "Use the Request a Service form on this website, call us, or send a WhatsApp message. We'll confirm the details and match you with a vetted engineer.",
  },
  {
    q: "How much will my job cost?",
    a: `Every job is quoted individually after the engineer assesses it. Your quote lists workmanship and materials separately, and nothing starts until you approve it. Materials are charged at cost, and Ti-Net's fee is a fixed ${site.serviceFeePercent}% of workmanship, already included in the quote.`,
  },
  {
    q: "When do I pay?",
    a: "You pay once the work is complete and you are satisfied. For larger jobs, we may ask for the cost of materials upfront so they can be purchased.",
  },
  {
    q: "How can I pay?",
    a: "We accept Mobile Money, bank transfer and cash. Your coordinator will confirm the payment details for your job.",
  },
  {
    q: "Can I buy my own materials?",
    a: "Yes. You can supply your own materials, or we can supply quality materials at cost. Your engineer will advise on what's needed.",
  },
  {
    q: "How are Ti-Net engineers vetted?",
    a: "Every engineer goes through an identity check, a hands-on skills assessment, reference checks and Ti-Net standards training before taking jobs. Customer feedback after each job keeps standards high.",
  },
  {
    q: "Do you handle emergencies?",
    a: "Yes. Choose “Emergency” on the request form or call us directly, and we'll get an engineer to you as quickly as possible.",
  },
  {
    q: "What if I'm not happy with the work?",
    a: "Contact us with your reference number. Ti-Net engineers stand behind their work, and we'll arrange for any issue with the workmanship to be put right.",
  },
  {
    q: "Which areas do you cover?",
    a: "Tell us your town or area when you make a request and we'll confirm availability. Our network of engineers is growing.",
  },
  {
    q: "Do you work with businesses and landlords?",
    a: "Yes. We offer maintenance contracts, AC servicing plans and multi-trade project support. See our For Business page.",
  },
  {
    q: "I'm a skilled artisan. How do I join?",
    a: "Apply through the Join as an Artisan page. We'll contact you for an interview and skills assessment.",
  },
];
