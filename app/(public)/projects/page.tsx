/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { getPublicProjects } from "@/lib/public-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/public/site-header";

export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await getPublicProjects();

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </Button>
        <div className="mb-10">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-300">Projects</p>
          <h1 className="mt-3 text-5xl font-semibold">Published work</h1>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.id} className="overflow-hidden rounded-lg border bg-card">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : null}
              <div className="space-y-4 p-5">
                <h2 className="text-xl font-semibold">{project.title}</h2>
                <p className="leading-7 text-muted-foreground">{project.description}</p>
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
          ))}
        </div>
      </section>
    </main>
  );
}
