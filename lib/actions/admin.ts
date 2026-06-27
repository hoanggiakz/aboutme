"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import slugify from "slugify";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import {
  aboutSchema,
  csvToArray,
  formDataToObject,
  heroSchema,
  projectSchema,
  resumeSchema,
  seoSchema,
  skillSchema,
  timelineSchema,
} from "@/lib/validations/admin";

export type CmsActionResult = {
  ok: boolean;
  message: string;
};

function publishedAt(status: "DRAFT" | "PUBLISHED") {
  return status === "PUBLISHED" ? new Date() : null;
}

function cleanSlug(value: string) {
  return slugify(value, { lower: true, strict: true, trim: true });
}

async function refresh(paths: string[]) {
  revalidateTag("portfolio");
  revalidatePath("/");
  for (const path of paths) revalidatePath(path);
}

export async function saveHeroAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = heroSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check hero fields." };
  const existing = await prisma.heroSection.findFirst();
  const data = { ...parsed.data, publishedAt: publishedAt(parsed.data.status) };
  if (existing) {
    await prisma.heroSection.update({ where: { id: existing.id }, data });
  } else {
    await prisma.heroSection.create({ data });
  }
  await refresh(["/admin/hero"]);
  return { ok: true, message: "Hero saved." };
}

export async function saveAboutAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = aboutSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check about fields." };
  const existing = await prisma.aboutSection.findFirst();
  const data = { ...parsed.data, publishedAt: publishedAt(parsed.data.status) };
  if (existing) {
    await prisma.aboutSection.update({ where: { id: existing.id }, data });
  } else {
    await prisma.aboutSection.create({ data });
  }
  await refresh(["/admin/about"]);
  return { ok: true, message: "About saved." };
}

export async function saveProjectAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check project fields." };
  const { id, tags, slug, ...input } = parsed.data;
  const data = {
    ...input,
    slug: cleanSlug(slug || input.title),
    tags: csvToArray(tags),
    publishedAt: publishedAt(input.status),
  };
  if (id) {
    await prisma.project.update({ where: { id }, data });
  } else {
    const count = await prisma.project.count();
    await prisma.project.create({ data: { ...data, order: count } });
  }
  await refresh(["/admin/projects", "/projects"]);
  return { ok: true, message: "Project saved." };
}

export async function deleteProjectAction(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  await refresh(["/admin/projects", "/projects"]);
}

export async function reorderProjectsAction(ids: string[]) {
  await requireAdmin();
  await prisma.$transaction(
    ids.map((id, order) => prisma.project.update({ where: { id }, data: { order } })),
  );
  await refresh(["/admin/projects", "/projects"]);
}

export async function saveSkillAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = skillSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check skill fields." };
  const { id, slug, ...input } = parsed.data;
  const data = {
    ...input,
    slug: cleanSlug(slug || input.title),
    publishedAt: publishedAt(input.status),
  };
  if (id) {
    await prisma.skill.update({ where: { id }, data });
  } else {
    const count = await prisma.skill.count();
    await prisma.skill.create({ data: { ...data, order: count } });
  }
  await refresh(["/admin/skills"]);
  return { ok: true, message: "Skill saved." };
}

export async function deleteSkillAction(id: string) {
  await requireAdmin();
  await prisma.skill.delete({ where: { id } });
  await refresh(["/admin/skills"]);
}

export async function reorderSkillsAction(ids: string[]) {
  await requireAdmin();
  await prisma.$transaction(
    ids.map((id, order) => prisma.skill.update({ where: { id }, data: { order } })),
  );
  await refresh(["/admin/skills"]);
}

export async function saveTimelineAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = timelineSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check timeline fields." };
  const { id, slug, startDate, endDate, ...input } = parsed.data;
  const data = {
    ...input,
    slug: cleanSlug(slug || input.title),
    startDate: startDate ? new Date(startDate) : null,
    endDate: endDate ? new Date(endDate) : null,
    publishedAt: publishedAt(input.status),
  };
  if (id) {
    await prisma.timelineItem.update({ where: { id }, data });
  } else {
    const count = await prisma.timelineItem.count();
    await prisma.timelineItem.create({ data: { ...data, order: count } });
  }
  await refresh(["/admin/timeline"]);
  return { ok: true, message: "Timeline item saved." };
}

export async function deleteTimelineAction(id: string) {
  await requireAdmin();
  await prisma.timelineItem.delete({ where: { id } });
  await refresh(["/admin/timeline"]);
}

export async function reorderTimelineAction(ids: string[]) {
  await requireAdmin();
  await prisma.$transaction(
    ids.map((id, order) =>
      prisma.timelineItem.update({ where: { id }, data: { order } }),
    ),
  );
  await refresh(["/admin/timeline"]);
}

export async function saveResumeAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = resumeSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check resume fields." };
  const existing = await prisma.resume.findFirst();
  const data = { ...parsed.data, publishedAt: publishedAt(parsed.data.status) };
  if (existing) {
    await prisma.resume.update({ where: { id: existing.id }, data });
  } else {
    await prisma.resume.create({ data });
  }
  await refresh(["/admin/resume", "/resume"]);
  return { ok: true, message: "Resume saved." };
}

export async function saveSeoAction(formData: FormData): Promise<CmsActionResult> {
  await requireAdmin();
  const parsed = seoSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false, message: "Check SEO fields." };
  const { keywords, ...input } = parsed.data;
  await prisma.seoSetting.upsert({
    where: { page: input.page },
    create: { ...input, noIndex: input.noIndex ?? false, keywords: csvToArray(keywords) },
    update: { ...input, noIndex: input.noIndex ?? false, keywords: csvToArray(keywords) },
  });
  await refresh(["/admin/seo"]);
  return { ok: true, message: "SEO saved." };
}
