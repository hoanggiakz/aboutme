import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

const published = { status: "PUBLISHED" as const };

const fallbackDate = new Date("2026-06-21");

const emptyPortfolio = {
  hero: {
    id: "fallback-hero",
    title: "Nguyen Hoang Gia",
    subtitle: "Web Developer / Full-stack learner",
    description:
      "I build clean web interfaces and practical full-stack apps, with a focus on React, Next.js, TypeScript, and products that are simple to use.",
    imageUrl: "/hoang/me.png",
    primaryCtaLabel: "View projects",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "Contact me",
    secondaryCtaHref: "#contact",
    order: 0,
    status: "PUBLISHED" as const,
    createdAt: fallbackDate,
    updatedAt: fallbackDate,
    publishedAt: fallbackDate,
  },
  about: {
    id: "fallback-about",
    title: "A developer who cares about both product and teamwork.",
    description:
      "I am Nguyen Hoang Gia, a web developer focused on building useful interfaces, learning full-stack architecture, and improving through real projects.",
    content:
      "<p>I started with HTML, CSS, and JavaScript, then moved into React, Next.js, TypeScript, and backend workflows. I like projects that are clear, maintainable, and useful for real users.</p><p>Outside coding, football is a big part of my life. It keeps me disciplined and reminds me that good work comes from practice, patience, communication, and teamwork.</p>",
    imageUrl: "/hoang/me.png",
    order: 0,
    status: "PUBLISHED" as const,
    createdAt: fallbackDate,
    updatedAt: fallbackDate,
    publishedAt: fallbackDate,
  },
  projects: [
    {
      id: "fallback-project-portfolio",
      title: "Apple-inspired Portfolio CMS",
      slug: "apple-inspired-portfolio-cms",
      description:
        "A personal portfolio rebuilt as a single Next.js full-stack app with a lightweight CMS, draft/published workflow, Prisma, and Cloudinary uploads.",
      content: "Case study content can be expanded from the CMS.",
      imageUrl: "/hoang/me.png",
      liveUrl: "",
      repoUrl: "https://github.com/hoanggiakz/aboutme",
      tags: ["Next.js", "TypeScript", "Prisma", "CMS"],
      order: 0,
      status: "PUBLISHED" as const,
      createdAt: fallbackDate,
      updatedAt: fallbackDate,
      publishedAt: fallbackDate,
    },
    {
      id: "fallback-project-kaiwa",
      title: "Kaiwa Japanese Conversation App",
      slug: "kaiwa-japanese-conversation-app",
      description:
        "A conversation-practice interface for Japanese learning with topic starters, chat flow, voice recording states, and correction-oriented responses.",
      content: "Case study content can be expanded from the CMS.",
      imageUrl:
        "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1400&q=80",
      liveUrl: "",
      repoUrl: "",
      tags: ["React", "TypeScript", "Voice UI", "Learning"],
      order: 1,
      status: "PUBLISHED" as const,
      createdAt: fallbackDate,
      updatedAt: fallbackDate,
      publishedAt: fallbackDate,
    },
  ],
  skills: [
    {
      id: "fallback-skill-react",
      title: "React",
      slug: "react",
      description: "Building component-based frontend interfaces and interaction flows.",
      category: "Frontend",
      icon: "RE",
      proficiency: 84,
      order: 0,
      status: "PUBLISHED" as const,
      createdAt: fallbackDate,
      updatedAt: fallbackDate,
      publishedAt: fallbackDate,
    },
    {
      id: "fallback-skill-next",
      title: "Next.js",
      slug: "nextjs",
      description: "Creating full-stack app routes, public pages, and admin workflows.",
      category: "Full-stack",
      icon: "NX",
      proficiency: 82,
      order: 1,
      status: "PUBLISHED" as const,
      createdAt: fallbackDate,
      updatedAt: fallbackDate,
      publishedAt: fallbackDate,
    },
    {
      id: "fallback-skill-typescript",
      title: "TypeScript",
      slug: "typescript",
      description: "Writing safer UI and server-side code with typed data contracts.",
      category: "Language",
      icon: "TS",
      proficiency: 78,
      order: 2,
      status: "PUBLISHED" as const,
      createdAt: fallbackDate,
      updatedAt: fallbackDate,
      publishedAt: fallbackDate,
    },
  ],
  timeline: [
    {
      id: "fallback-timeline-portfolio",
      title: "Portfolio CMS rebuild",
      slug: "portfolio-cms-rebuild",
      description:
        "Rebuilt an older static portfolio into a modern Next.js app with CMS editing, Prisma data models, auth, uploads, and published-only public pages.",
      content: "",
      company: "Personal project",
      location: "Vietnam",
      startDate: new Date("2026-06-01"),
      endDate: null,
      order: 0,
      status: "PUBLISHED" as const,
      createdAt: fallbackDate,
      updatedAt: fallbackDate,
      publishedAt: fallbackDate,
    },
  ],
  resume: null,
  seo: {
    id: "fallback-seo",
    page: "home",
    title: "Nguyen Hoang Gia - Web Developer Portfolio",
    description:
      "Personal portfolio of Nguyen Hoang Gia, a web developer working with React, Next.js, TypeScript, and practical full-stack projects.",
    ogImage: "/hoang/me.png",
    keywords: ["Nguyen Hoang Gia", "Hoang Gia", "Web Developer", "React", "Next.js"],
    canonicalUrl: null,
    noIndex: false,
    createdAt: fallbackDate,
    updatedAt: fallbackDate,
  },
};

function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

function reportPublicDataError(message: string, error: unknown) {
  if (process.env.NODE_ENV === "development") {
    console.warn(message, error);
  }
}

export const getPublicPortfolio = unstable_cache(
  async () => {
    if (!hasDatabaseUrl()) return emptyPortfolio;

    try {
      const [hero, about, projects, skills, timeline, resume, seo] =
        await Promise.all([
          prisma.heroSection.findFirst({
            where: published,
            orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
          }),
          prisma.aboutSection.findFirst({
            where: published,
            orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
          }),
          prisma.project.findMany({
            where: published,
            orderBy: [{ order: "asc" }, { createdAt: "desc" }],
          }),
          prisma.skill.findMany({
            where: published,
            orderBy: [{ order: "asc" }, { title: "asc" }],
          }),
          prisma.timelineItem.findMany({
            where: published,
            orderBy: [{ order: "asc" }, { startDate: "desc" }],
          }),
          prisma.resume.findFirst({
            where: published,
            orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
          }),
          prisma.seoSetting.findUnique({ where: { page: "home" } }),
        ]);

      return { hero, about, projects, skills, timeline, resume, seo };
    } catch (error) {
      reportPublicDataError("Public portfolio data unavailable.", error);
      return emptyPortfolio;
    }
  },
  ["public-portfolio"],
  { revalidate: 300, tags: ["portfolio"] },
);

export async function getPublicProjects() {
  if (!hasDatabaseUrl()) return [];

  try {
    return await prisma.project.findMany({
      where: published,
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
  } catch (error) {
    reportPublicDataError("Public projects unavailable.", error);
    return [];
  }
}

export async function getPublicResume() {
  if (!hasDatabaseUrl()) return null;

  try {
    return await prisma.resume.findFirst({
      where: published,
      orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
    });
  } catch (error) {
    reportPublicDataError("Public resume unavailable.", error);
    return null;
  }
}
