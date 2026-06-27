import { AboutForm } from "@/components/admin/about-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AboutAdminPage() {
  await requireAdmin();
  const about = await prisma.aboutSection.findFirst();

  return (
    <Card>
      <CardHeader>
        <CardTitle>About section</CardTitle>
      </CardHeader>
      <CardContent>
        <AboutForm
          initial={
            about
              ? {
                  title: about.title,
                  description: about.description ?? "",
                  content: about.content,
                  imageUrl: about.imageUrl ?? "",
                  status: about.status,
                }
              : null
          }
        />
      </CardContent>
    </Card>
  );
}
