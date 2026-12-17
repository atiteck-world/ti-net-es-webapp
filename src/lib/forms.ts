/** Shared form definitions used by both the browser forms and the API routes. */

export const urgencyOptions = [
  { value: "emergency", label: "Emergency (today)" },
  { value: "this-week", label: "This week" },
  { value: "flexible", label: "Flexible" },
] as const;

export const timeOptions = [
  { value: "morning", label: "Morning (8am – 12pm)" },
  { value: "afternoon", label: "Afternoon (12pm – 4pm)" },
  { value: "evening", label: "Late afternoon (4pm – 6pm)" },
  { value: "any", label: "Any time" },
] as const;

export const experienceOptions = ["Less than 2 years", "2 – 5 years", "5 – 10 years", "Over 10 years"] as const;

export type ServiceRequest = {
  service: string;
  description: string;
  area: string;
  gpsAddress: string;
  date: string;
  time: string;
  urgency: string;
  name: string;
  phone: string;
  email: string;
  whatsapp: boolean;
};

export type ArtisanApplication = {
  name: string;
  phone: string;
  email: string;
  location: string;
  trades: string[];
  experience: string;
  certifications: string;
  about: string;
  ghanaCard: boolean;
  ownTools: boolean;
  consent: boolean;
};

const PHONE_RE = /^\+?[0-9][0-9\s-]{8,16}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Errors = Record<string, string>;

export function validateRequest(r: Partial<ServiceRequest>): Errors {
  const e: Errors = {};
  if (!r.service) e.service = "Please choose a service.";
  if (!r.description || r.description.trim().length < 10) e.description = "Please describe the job in a few words (at least 10 characters).";
  if (!r.area?.trim()) e.area = "Please tell us your town or area.";
  if (!r.urgency) e.urgency = "Please choose how soon you need help.";
  if (!r.name?.trim()) e.name = "Please enter your name.";
  if (!r.phone || !PHONE_RE.test(r.phone.trim())) e.phone = "Please enter a valid phone number, e.g. 024 123 4567.";
  if (r.email && !EMAIL_RE.test(r.email.trim())) e.email = "Please enter a valid email address or leave it blank.";
  return e;
}

export function validateApplication(a: Partial<ArtisanApplication>): Errors {
  const e: Errors = {};
  if (!a.name?.trim()) e.name = "Please enter your full name.";
  if (!a.phone || !PHONE_RE.test(a.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (a.email && !EMAIL_RE.test(a.email.trim())) e.email = "Please enter a valid email address or leave it blank.";
  if (!a.location?.trim()) e.location = "Please tell us where you are based.";
  if (!a.trades || a.trades.length === 0) e.trades = "Please choose at least one trade.";
  if (!a.experience) e.experience = "Please choose your experience.";
  if (!a.consent) e.consent = "Please agree so we can contact you about your application.";
  return e;
}
