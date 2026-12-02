/**
 * Contact form option lists, shared by the form (client) and the server action
 * so the server can validate against exactly what the UI offers.
 * (Kept out of contact.ts because "use server" files may only export async functions.)
 */
import { services } from "@/content/site";

export const serviceOptions: readonly string[] = services.map((s) => s.title);

export const budgetOptions = ["< $5k", "$5k – $15k", "$15k – $30k", "$30k+"] as const;

export const contactLimits = { name: 100, email: 200, message: 5000 } as const;
