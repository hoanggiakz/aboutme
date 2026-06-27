import { SeoForm } from "@/components/admin/seo-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function SeoAdminPage() {
  await requireAdmin();
  const seo = await prisma.seoSetting.findUnique({ where: { page: "home" } });

  return (
    <Card>
      <CardHeader>
        <CardTitle>SEO</CardTitle>
      </CardHeader>
      <CardContent>
        <SeoForm
          initial={
            seo
              ? {
                  page: seo.page,
                  title: seo.title,
                  description: seo.description,
                  ogImage: seo.ogImage ?? "",
                  keywords: seo.keywords.join(", "),
                  canonicalUrl: seo.canonicalUrl ?? "",
                  noIndex: seo.noIndex,
                }
              : null
          }
        />
      </CardContent>
    </Card>
  );
}
