"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { saveAboutAction } from "@/lib/actions/admin";
import { aboutSchema } from "@/lib/validations/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadField } from "@/components/admin/upload-field";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { valuesToFormData } from "@/components/admin/form-helpers";

type AboutValues = z.input<typeof aboutSchema>;

export function AboutForm({
  initial,
}: {
  initial?: Partial<AboutValues> | null;
}) {
  const router = useRouter();
  const form = useForm<AboutValues>({
    resolver: zodResolver(aboutSchema),
    defaultValues: {
      title: initial?.title ?? "About",
      description: initial?.description ?? "",
      content: initial?.content ?? "<p>Write your story here.</p>",
      imageUrl: initial?.imageUrl ?? "",
      status: initial?.status ?? "DRAFT",
    },
  });

  async function onSubmit(values: AboutValues) {
    const result = await saveAboutAction(valuesToFormData(values));
    toast[result.ok ? "success" : "error"](result.message);
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label>Title</Label>
        <Input {...form.register("title")} />
      </div>
      <div className="space-y-2">
        <Label>Short description</Label>
        <Textarea {...form.register("description")} />
      </div>
      <UploadField
        label="About image"
        folder="portfolio/about"
        accept="image/*"
        value={form.watch("imageUrl")}
        onChange={(url) => form.setValue("imageUrl", url, { shouldDirty: true })}
      />
      <div className="space-y-2">
        <Label>Story</Label>
        <RichTextEditor
          value={form.watch("content")}
          onChange={(html) => form.setValue("content", html, { shouldDirty: true })}
        />
      </div>
      <div className="flex items-center justify-between gap-4">
        <select
          className="h-10 rounded-md border bg-background px-3 text-sm"
          {...form.register("status")}
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
        <Button disabled={form.formState.isSubmitting}>Save about</Button>
      </div>
    </form>
  );
}
