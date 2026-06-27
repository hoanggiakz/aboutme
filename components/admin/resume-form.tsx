"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { saveResumeAction } from "@/lib/actions/admin";
import { resumeSchema } from "@/lib/validations/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UploadField } from "@/components/admin/upload-field";
import { valuesToFormData } from "@/components/admin/form-helpers";

type ResumeValues = z.input<typeof resumeSchema>;

export function ResumeForm({
  initial,
}: {
  initial?: Partial<ResumeValues> | null;
}) {
  const router = useRouter();
  const form = useForm<ResumeValues>({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      title: initial?.title ?? "Resume",
      description: initial?.description ?? "",
      fileUrl: initial?.fileUrl ?? "",
      fileName: initial?.fileName ?? "",
      version: initial?.version ?? "",
      status: initial?.status ?? "DRAFT",
    },
  });

  async function onSubmit(values: ResumeValues) {
    const result = await saveResumeAction(valuesToFormData(values));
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
          <Label>Version</Label>
          <Input placeholder="2026.1" {...form.register("version")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} />
      </div>
      <UploadField
        label="Resume PDF"
        folder="portfolio/resume"
        accept="application/pdf"
        value={form.watch("fileUrl")}
        onChange={(url, fileName) => {
          form.setValue("fileUrl", url, { shouldDirty: true });
          if (fileName) form.setValue("fileName", fileName, { shouldDirty: true });
        }}
      />
      <div className="space-y-2">
        <Label>File name</Label>
        <Input {...form.register("fileName")} />
      </div>
      <div className="flex items-center justify-between gap-4">
        <select
          className="h-10 rounded-md border bg-background px-3 text-sm"
          {...form.register("status")}
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
        <Button disabled={form.formState.isSubmitting}>Save resume</Button>
      </div>
    </form>
  );
}
