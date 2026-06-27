"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { saveSeoAction } from "@/lib/actions/admin";
import { seoSchema } from "@/lib/validations/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadField } from "@/components/admin/upload-field";
import { valuesToFormData } from "@/components/admin/form-helpers";

type SeoValues = z.input<typeof seoSchema>;

export function SeoForm({ initial }: { initial?: Partial<SeoValues> | null }) {
  const router = useRouter();
  const form = useForm<SeoValues>({
    resolver: zodResolver(seoSchema),
    defaultValues: {
      page: initial?.page ?? "home",
      title: initial?.title ?? "Personal Portfolio",
      description: initial?.description ?? "",
      ogImage: initial?.ogImage ?? "",
      keywords: initial?.keywords ?? "",
      canonicalUrl: initial?.canonicalUrl ?? "",
      noIndex: initial?.noIndex ?? false,
    },
  });

  async function onSubmit(values: SeoValues) {
    const result = await saveSeoAction(valuesToFormData(values));
    toast[result.ok ? "success" : "error"](result.message);
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Page key</Label>
          <Input {...form.register("page")} />
        </div>
        <div className="space-y-2">
          <Label>Title</Label>
          <Input {...form.register("title")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} />
      </div>
      <UploadField
        label="Open Graph image"
        folder="portfolio/seo"
        accept="image/*"
        value={form.watch("ogImage")}
        onChange={(url) => form.setValue("ogImage", url, { shouldDirty: true })}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Keywords</Label>
          <Input placeholder="nextjs, design, engineering" {...form.register("keywords")} />
        </div>
        <div className="space-y-2">
          <Label>Canonical URL</Label>
          <Input {...form.register("canonicalUrl")} />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...form.register("noIndex")} />
        Hide from search engines
      </label>
      <Button disabled={form.formState.isSubmitting}>Save SEO</Button>
    </form>
  );
}
