/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Code2, Download, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/public/reveal";
import { HeroVisual } from "@/components/public/hero-visual";
import { SiteHeader } from "@/components/public/site-header";
import { formatDateRange } from "@/lib/utils";

type PortfolioData = Awaited<ReturnType<typeof import("@/lib/public-data").getPublicPortfolio>>;

export function PortfolioPage({ data }: { data: PortfolioData }) {
  const { hero, about, projects, skills, timeline, resume } = data;

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader resumeUrl={resume?.fileUrl} />
      <section className="mx-auto grid min-h-[calc(100vh-3.5rem)] max-w-6xl items-center gap-12 px-4 py-12 md:grid-cols-[1fr_0.9fr] md:py-20">
        <Reveal>
          <div className="space-y-8">
            {hero?.subtitle ? (
              <Badge className="border-blue-500/30 text-blue-600 dark:text-blue-300">
                {hero.subtitle}
              </Badge>
            ) : null}
            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] md:text-7xl">
                {hero?.title ?? "Build a portfolio from the CMS."}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                {hero?.description ??
                  "Seed the database, publish the hero section, and the public page will render your story."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {hero?.primaryCtaHref ? (
                <Button asChild size="lg">
                  <Link href={hero.primaryCtaHref}>
                    {hero.primaryCtaLabel ?? "View work"}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : null}
              {hero?.secondaryCtaHref ? (
                <Button asChild size="lg" variant="outline">
                  <Link href={hero.secondaryCtaHref}>
                    {hero.secondaryCtaLabel ?? "Resume"}
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </Reveal>
        <HeroVisual imageUrl={hero?.imageUrl} title={hero?.title ?? "Portfolio"} />
      </section>

      <section id="about" className="border-y bg-muted/40 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[0.8fr_1fr]">
          <Reveal>
            <div className="space-y-4">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-300">About</p>
              <h2 className="text-4xl font-semibold md:text-5xl">
                {about?.title ?? "A focused story goes here."}
              </h2>
              {about?.description ? (
                <p className="text-lg leading-8 text-muted-foreground">
                  {about.description}
                </p>
              ) : null}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-6">
              {about?.imageUrl ? (
                <img
                  src={about.imageUrl}
                  alt={about.title}
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              ) : null}
              <div
                className="prose-lite"
                dangerouslySetInnerHTML={{
                  __html: about?.content ?? "<p>Publish your about section from the CMS.</p>",
                }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-300">Projects</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Selected work</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/projects">All projects</Link>
          </Button>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.slice(0, 4).map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article className="group overflow-hidden rounded-lg border bg-card">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
                <div className="space-y-4 p-5">
                  <div>
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.liveUrl ? (
                      <Button asChild size="sm" variant="outline">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          <ArrowUpRight className="h-4 w-4" />
                          Live
                        </a>
                      </Button>
                    ) : null}
                    {project.repoUrl ? (
                      <Button asChild size="sm" variant="ghost">
                        <a href={project.repoUrl} target="_blank" rel="noreferrer">
                          <Code2 className="h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills" className="border-y bg-muted/40 py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal className="mb-10">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-300">Skills</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Capabilities</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill, index) => (
              <Reveal key={skill.id} delay={index * 0.03}>
                <div className="rounded-lg border bg-card p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {skill.icon ?? skill.title.slice(0, 2)}
                    </div>
                    {skill.category ? <Badge>{skill.category}</Badge> : null}
                  </div>
                  <h3 className="font-semibold">{skill.title}</h3>
                  {skill.description ? (
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {skill.description}
                    </p>
                  ) : null}
                  <div className="mt-5 h-1.5 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-6xl px-4 py-24">
        <Reveal className="mb-10">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-300">Experience</p>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Timeline</h2>
        </Reveal>
        <div className="space-y-4">
          {timeline.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <article className="grid gap-4 rounded-lg border bg-card p-5 md:grid-cols-[180px_1fr]">
                <p className="text-sm text-muted-foreground">
                  {formatDateRange(item.startDate, item.endDate)}
                </p>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[item.company, item.location].filter(Boolean).join(" / ")}
                  </p>
                  <p className="mt-4 leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t bg-foreground py-20 text-background">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm opacity-70">Contact</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-semibold md:text-5xl">
              Interested in building something deliberate and useful?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary">
              <a href="mailto:hoanggiakz@gmail.com">
                <Mail className="h-4 w-4" />
                Email
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="https://github.com/hoanggiakz" target="_blank" rel="noreferrer">
                <Code2 className="h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a
                href="https://www.linkedin.com/in/gia-nguy%E1%BB%85n-ho%C3%A0ng-aa56972b5/"
                target="_blank"
                rel="noreferrer"
              >
                <BriefcaseBusiness className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
            {resume?.fileUrl ? (
              <Button asChild variant="secondary">
                <a href={resume.fileUrl} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
