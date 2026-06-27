import { SkillManager, type SkillAdminItem } from "@/components/admin/skill-manager";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function SkillsAdminPage() {
  await requireAdmin();
  const skills = await prisma.skill.findMany({
    orderBy: [{ order: "asc" }, { title: "asc" }],
  });
  const items: SkillAdminItem[] = skills.map((skill) => ({
    id: skill.id,
    title: skill.title,
    slug: skill.slug,
    description: skill.description ?? "",
    category: skill.category ?? "",
    icon: skill.icon ?? "",
    proficiency: skill.proficiency,
    status: skill.status,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills</CardTitle>
      </CardHeader>
      <CardContent>
        <SkillManager skills={items} />
      </CardContent>
    </Card>
  );
}
