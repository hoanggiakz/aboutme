"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { saveHeroAction } from "@/lib/actions/admin";
import { heroSchema } from "@/lib/validations/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadField } from "@/components/admin/upload-field";
import { valuesToFormData } from "@/components/admin/form-helpers";

type HeroValues = z.input<typeof heroSchema>;

export function HeroForm({ initial }: { initial?: Partial<HeroValues> | null }) {
  const router = useRouter();
  const form = useForm<HeroValues>({
    resolver: zodResolver(heroSchema),
    defaultValues: {
      title: initial?.title ?? "Designing useful software with care.",
      subtitle: initial?.subtitle ?? "",
      description: initial?.description ?? "",
      imageUrl: initial?.imageUrl ?? "",
      primaryCtaLabel: initial?.primaryCtaLabel ?? "View projects",
      primaryCtaHref: initial?.primaryCtaHref ?? "#projects",
      secondaryCtaLabel: initial?.secondaryCtaLabel ?? "Download resume",
      secondaryCtaHref: initial?.secondaryCtaHref ?? "/resume",
      status: initial?.status ?? "DRAFT",
    },
  });

  async function onSubmit(values: HeroValues) {
    const result = await saveHeroAction(valuesToFormData(values));
    toast[result.ok ? "success" : "error"](result.message);
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Title</Label>
          <Input {...form.register("title")} />
        </div>
        <div className="space-y-2">
          <Label>Subtitle</Label>
          <Input {...form.register("subtitle")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} />
      </div>
      <UploadField
        label="Hero image"
        folder="portfolio/hero"
        accept="image/*"
        value={form.watch("imageUrl")}
        onChange={(url) => form.setValue("imageUrl", url, { shouldDirty: true })}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Primary CTA label</Label>
          <Input {...form.register("primaryCtaLabel")} />
        </div>
        <div className="space-y-2">
          <Label>Primary CTA href</Label>
          <Input {...form.register("primaryCtaHref")} />
        </div>
        <div className="space-y-2">
          <Label>Secondary CTA label</Label>
          <Input {...form.register("secondaryCtaLabel")} />
        </div>
        <div className="space-y-2">
          <Label>Secondary CTA href</Label>
          <Input {...form.register("secondaryCtaHref")} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <select
          className="h-10 rounded-md border bg-background px-3 text-sm"
          {...form.register("status")}
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
        <Button disabled={form.formState.isSubmitting}>Save hero</Button>
      </div>
    </form>
  );
}
