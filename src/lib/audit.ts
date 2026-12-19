import { serviceOptions, budgetOptions } from "@/lib/site";

export type AuditInput = {
  name: string;
  email: string;
  phone: string;
  business: string;
  website: string;
  services: string[];
  budget: string;
  message: string;
  company_url?: string; // honeypot: real people never fill this
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function validate(body: Record<string, unknown>) {
  const data: AuditInput = {
    name: clean(body.name, 100),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 30),
    business: clean(body.business, 150),
    website: clean(body.website, 300),
    services: Array.isArray(body.services)
      ? body.services.filter((s): s is string => typeof s === "string" && serviceOptions.includes(s))
      : [],
    budget: budgetOptions.includes(clean(body.budget, 50)) ? clean(body.budget, 50) : "",
    message: clean(body.message, 2000),
    company_url: clean(body.company_url, 200),
  };

  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email.";
  if (data.phone && !/^[+\d][\d\s()-]{6,}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.business.length < 2) errors.business = "Please enter your business name.";

  return { data, errors };
}

