import { ProjectManager, type ProjectAdminItem } from "@/components/admin/project-manager";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProjectsAdminPage() {
  await requireAdmin();
  const projects = await prisma.project.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
  const items: ProjectAdminItem[] = projects.map((project) => ({
    id: project.id,
    title: project.title,
    slug: project.slug,
    description: project.description,
    content: project.content ?? "",
    imageUrl: project.imageUrl ?? "",
    liveUrl: project.liveUrl ?? "",
    repoUrl: project.repoUrl ?? "",
    tags: project.tags.join(", "),
    status: project.status,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects</CardTitle>
      </CardHeader>
      <CardContent>
        <ProjectManager projects={items} />
      </CardContent>
    </Card>
  );
}
