import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@example.com";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "change-me-please";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash, name: "Portfolio Admin" },
    create: { email, passwordHash, name: "Portfolio Admin" },
  });

  const now = new Date();

  await prisma.project.deleteMany({
    where: { slug: { in: ["portfolio-cms", "product-analytics-dashboard"] } },
  });
  await prisma.skill.deleteMany({
    where: {
      slug: {
        in: ["prisma", "postgresql", "product-design", "cloudinary"],
      },
    },
  });
  await prisma.timelineItem.deleteMany({
    where: {
      slug: { in: ["senior-full-stack-developer", "frontend-engineer"] },
    },
  });

  const heroData = {
    title: "Nguyen Hoang Gia",
    subtitle: "Web Developer / Full-stack learner",
    description:
      "I build clean web interfaces and practical full-stack apps, with a focus on React, Next.js, TypeScript, and products that are simple to use.",
    imageUrl: "/hoang/me.png",
    primaryCtaLabel: "View projects",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "Contact me",
    secondaryCtaHref: "#contact",
    status: "PUBLISHED" as const,
    publishedAt: now,
  };

  await prisma.heroSection.upsert({
    where: { id: "seed-hero" },
    update: heroData,
    create: {
      id: "seed-hero",
      ...heroData,
    },
  });

  const aboutData = {
    title: "A developer who cares about both product and teamwork.",
    description:
      "I am Nguyen Hoang Gia, a web developer focused on building useful interfaces, learning full-stack architecture, and improving through real projects.",
    content:
      "<p>I started with HTML, CSS, and JavaScript, then moved into React, Next.js, TypeScript, and backend workflows. I like projects that are clear, maintainable, and useful for real users.</p><p>Outside coding, football is a big part of my life. It keeps me disciplined and reminds me that good work comes from practice, patience, communication, and teamwork.</p><p>This portfolio is built as a small CMS so I can keep projects, skills, resume, and SEO content updated without editing code every time.</p>",
    imageUrl: "/hoang/me.png",
    status: "PUBLISHED" as const,
    publishedAt: now,
  };

  await prisma.aboutSection.upsert({
    where: { id: "seed-about" },
    update: aboutData,
    create: {
      id: "seed-about",
      ...aboutData,
    },
  });

  const projects = [
    {
      title: "Apple-inspired Portfolio CMS",
      slug: "apple-inspired-portfolio-cms",
      description:
        "A personal portfolio rebuilt as a single Next.js full-stack app with a lightweight CMS, draft/published workflow, Prisma, and Cloudinary uploads.",
      imageUrl: "/hoang/me.png",
      liveUrl: "",
      repoUrl: "https://github.com/hoanggiakz/aboutme",
      tags: ["Next.js", "TypeScript", "Prisma", "CMS"],
      order: 0,
    },
    {
      title: "Kaiwa Japanese Conversation App",
      slug: "kaiwa-japanese-conversation-app",
      description:
        "A conversation-practice interface for Japanese learning with topic starters, chat flow, voice recording states, and correction-oriented responses.",
      imageUrl:
        "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1400&q=80",
      liveUrl: "",
      repoUrl: "",
      tags: ["React", "TypeScript", "Voice UI", "Learning"],
      order: 1,
    },
    {
      title: "SmartPark Interface Study",
      slug: "smartpark-interface-study",
      description:
        "A UI analysis and interface direction for a parking-related product, focused on clear flows, practical screens, and user-friendly controls.",
      imageUrl:
        "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1400&q=80",
      liveUrl: "",
      repoUrl: "",
      tags: ["UI Analysis", "Product Design", "Frontend"],
      order: 2,
    },
    {
      title: "React Auth Frontend",
      slug: "react-auth-frontend",
      description:
        "A frontend authentication project built with a modern React stack, focused on login flows, protected screens, and clean component structure.",
      imageUrl:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1400&q=80",
      liveUrl: "",
      repoUrl: "",
      tags: ["React", "Vite", "Auth", "Frontend"],
      order: 3,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: {
        ...project,
        content: "Case study content can be expanded from the CMS.",
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  const skills = [
    ["HTML / CSS", "html-css", "Frontend", "HC", 90],
    ["JavaScript", "javascript", "Language", "JS", 86],
    ["React", "react", "Frontend", "RE", 84],
    ["Next.js", "nextjs", "Full-stack", "NX", 82],
    ["TypeScript", "typescript", "Language", "TS", 78],
    ["TailwindCSS", "tailwindcss", "UI", "TW", 84],
    ["Prisma / PostgreSQL", "prisma-postgresql", "Data", "DB", 72],
    ["Product UI", "product-ui", "Design", "UI", 80],
  ] as const;

  for (const [index, skill] of skills.entries()) {
    const [title, slug, category, icon, proficiency] = skill;
    await prisma.skill.upsert({
      where: { slug },
      update: { title, category, icon, proficiency, order: index },
      create: {
        title,
        slug,
        category,
        icon,
        proficiency,
        description: `Practical ${title} experience through portfolio, CMS, learning, and product-interface projects.`,
        order: index,
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  const timeline = [
    {
      title: "Portfolio CMS rebuild",
      slug: "portfolio-cms-rebuild",
      company: "Personal project",
      location: "Vietnam",
      description:
        "Rebuilt an older static portfolio into a modern Next.js app with CMS editing, Prisma data models, auth, uploads, and published-only public pages.",
      startDate: new Date("2026-06-01"),
      order: 0,
    },
    {
      title: "Frontend and learning projects",
      slug: "frontend-and-learning-projects",
      company: "Personal practice",
      location: "Vietnam",
      description:
        "Worked on React/Vite auth flows, Japanese conversation practice UI, and product interface studies to improve frontend structure and user experience.",
      startDate: new Date("2025-01-01"),
      order: 1,
    },
    {
      title: "Static portfolio v1",
      slug: "static-portfolio-v1",
      company: "Personal website",
      location: "Vietnam",
      description:
        "Created the first version of a personal about-me site with HTML, CSS, JavaScript, social links, and personal story sections.",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2024-12-01"),
      order: 2,
    },
  ];

  for (const item of timeline) {
    await prisma.timelineItem.upsert({
      where: { slug: item.slug },
      update: item,
      create: {
        ...item,
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  const resumeData = {
    title: "Resume",
    description: "Upload the latest resume PDF in the CMS when it is ready.",
    fileUrl: "https://res.cloudinary.com/demo/image/upload/sample.pdf",
    fileName: "resume.pdf",
    version: "demo",
    status: "PUBLISHED" as const,
    publishedAt: now,
  };

  await prisma.resume.upsert({
    where: { id: "seed-resume" },
    update: resumeData,
    create: {
      id: "seed-resume",
      ...resumeData,
    },
  });

  const seoData = {
    title: "Nguyen Hoang Gia - Web Developer Portfolio",
    description:
      "Personal portfolio of Nguyen Hoang Gia, a web developer working with React, Next.js, TypeScript, and practical full-stack projects.",
    keywords: ["Nguyen Hoang Gia", "Hoang Gia", "Web Developer", "React", "Next.js"],
  };

  await prisma.seoSetting.upsert({
    where: { page: "home" },
    update: seoData,
    create: {
      page: "home",
      ...seoData,
    },
  });

  console.log(`Seed complete. Login with ${email} / ${password}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
