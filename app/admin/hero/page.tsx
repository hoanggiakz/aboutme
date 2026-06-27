import { HeroForm } from "@/components/admin/hero-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HeroAdminPage() {
  await requireAdmin();
  const hero = await prisma.heroSection.findFirst();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hero section</CardTitle>
      </CardHeader>
      <CardContent>
        <HeroForm
          initial={
            hero
              ? {
                  title: hero.title,
                  subtitle: hero.subtitle ?? "",
                  description: hero.description,
                  imageUrl: hero.imageUrl ?? "",
                  primaryCtaLabel: hero.primaryCtaLabel ?? "",
                  primaryCtaHref: hero.primaryCtaHref ?? "",
                  secondaryCtaLabel: hero.secondaryCtaLabel ?? "",
                  secondaryCtaHref: hero.secondaryCtaHref ?? "",
                  status: hero.status,
                }
              : null
          }
        />
      </CardContent>
    </Card>
  );
}
