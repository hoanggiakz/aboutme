import { TimelineManager, type TimelineAdminItem } from "@/components/admin/timeline-manager";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function dateInput(value?: Date | null) {
  return value ? value.toISOString().slice(0, 10) : "";
}

export default async function TimelineAdminPage() {
  await requireAdmin();
  const timeline = await prisma.timelineItem.findMany({
    orderBy: [{ order: "asc" }, { startDate: "desc" }],
  });
  const items: TimelineAdminItem[] = timeline.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    description: item.description,
    content: item.content ?? "",
    company: item.company ?? "",
    location: item.location ?? "",
    startDate: dateInput(item.startDate),
    endDate: dateInput(item.endDate),
    status: item.status,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <TimelineManager timeline={items} />
      </CardContent>
    </Card>
  );
}
