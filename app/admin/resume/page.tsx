import { ResumeForm } from "@/components/admin/resume-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ResumeAdminPage() {
  await requireAdmin();
  const resume = await prisma.resume.findFirst();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resume</CardTitle>
      </CardHeader>
      <CardContent>
        <ResumeForm
          initial={
            resume
              ? {
                  title: resume.title,
                  description: resume.description ?? "",
                  fileUrl: resume.fileUrl,
                  fileName: resume.fileName ?? "",
                  version: resume.version ?? "",
                  status: resume.status,
                }
              : null
          }
        />
      </CardContent>
    </Card>
  );
}
