import { BarChart3, FileText, FolderKanban, Sparkles } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const admin = await requireAdmin();
  const [projects, skills, timeline, media] = await Promise.all([
    prisma.project.count(),
    prisma.skill.count(),
    prisma.timelineItem.count(),
    prisma.mediaAsset.count(),
  ]);

  const stats = [
    { label: "Projects", value: projects, icon: FolderKanban },
    { label: "Skills", value: skills, icon: Sparkles },
    { label: "Timeline", value: timeline, icon: FileText },
    { label: "Media", value: media, icon: BarChart3 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">Signed in as {admin.email}</p>
        <h1 className="mt-2 text-3xl font-semibold">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Publishing model</CardTitle>
          <CardDescription>
            Public pages only read records marked as Published. Drafts stay inside the CMS.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
