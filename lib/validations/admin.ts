import { z } from "zod";

export const statusSchema = z.enum(["DRAFT", "PUBLISHED"]);

const nullableUrl = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined));

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const heroSchema = z.object({
  title: z.string().min(2),
  subtitle: z.string().optional(),
  description: z.string().min(10),
  imageUrl: nullableUrl,
  primaryCtaLabel: z.string().optional(),
  primaryCtaHref: z.string().optional(),
  secondaryCtaLabel: z.string().optional(),
  secondaryCtaHref: z.string().optional(),
  status: statusSchema,
});

export const aboutSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  content: z.string().min(10),
  imageUrl: nullableUrl,
  status: statusSchema,
});

export const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().min(10),
  content: z.string().optional(),
  imageUrl: nullableUrl,
  liveUrl: nullableUrl,
  repoUrl: nullableUrl,
  tags: z.string().optional(),
  status: statusSchema,
});

export const skillSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().optional(),
  category: z.string().optional(),
  icon: z.string().optional(),
  proficiency: z.coerce.number().min(1).max(100),
  status: statusSchema,
});

export const timelineSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().min(10),
  content: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  status: statusSchema,
});

export const resumeSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  fileUrl: z.string().url(),
  fileName: z.string().optional(),
  version: z.string().optional(),
  status: statusSchema,
});

export const seoSchema = z.object({
  page: z.string().min(1),
  title: z.string().min(2),
  description: z.string().min(10),
  ogImage: nullableUrl,
  keywords: z.string().optional(),
  canonicalUrl: nullableUrl,
  noIndex: z.coerce.boolean().optional(),
});

export function formDataToObject(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

export function csvToArray(value?: string) {
  return value
    ? value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];
}
