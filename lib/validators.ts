import { z } from "zod";

export const matterValues = [
  "Trademarks",
  "Patents & Utility Models",
  "Copyright & Creative Industries",
  "IP Litigation & Anti-Counterfeiting",
  "Other",
] as const;

export type MatterValue = (typeof matterValues)[number];

const phonePattern = /^(\+254|0)[17]\d{8}$/;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine((v) => phonePattern.test(v.replace(/\s+/g, "")), {
      message: "Use a Kenyan mobile number, e.g. +254 7XX XXX XXX.",
    }),
  matter: z
    .string()
    .refine(
      (v) => (matterValues as readonly string[]).includes(v),
      { message: "Choose the matter type." }
    ),
  message: z
    .string()
    .trim()
    .min(20, "Please give a brief description (at least 20 characters)."),
  consent: z
    .boolean()
    .refine((v) => v === true, {
      message: "Please acknowledge the disclaimer to continue.",
    }),
});

export type ContactInput = z.infer<typeof contactSchema>;
