"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import {
  deleteProjectAction,
  reorderProjectsAction,
  saveProjectAction,
} from "@/lib/actions/admin";
import { projectSchema } from "@/lib/validations/admin";
import { valuesToFormData } from "@/components/admin/form-helpers";
import { SortableList, type SortableItem } from "@/components/admin/sortable-list";
import { UploadField } from "@/components/admin/upload-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ProjectValues = z.input<typeof projectSchema>;

export type ProjectAdminItem = ProjectValues & {
  id: string;
  tags: string;
  status: "DRAFT" | "PUBLISHED";
};

function emptyProject(): ProjectValues {
  return {
    title: "",
    slug: "",
    description: "",
    content: "",
    imageUrl: "",
    liveUrl: "",
    repoUrl: "",
    tags: "",
    status: "DRAFT",
  };
}

function ProjectForm({
  project,
  onReset,
}: {
  project?: ProjectAdminItem;
  onReset: () => void;
}) {
  const router = useRouter();
  const form = useForm<ProjectValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: project ?? emptyProject(),
  });

  async function onSubmit(values: ProjectValues) {
    const result = await saveProjectAction(valuesToFormData(values));
    toast[result.ok ? "success" : "error"](result.message);
    router.refresh();
  }

  async function remove() {
    if (!project?.id) return;
    await deleteProjectAction(project.id);
    toast.success("Project deleted.");
    onReset();
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <input type="hidden" {...form.register("id")} />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Title</Label>
          <Input {...form.register("title")} />
        </div>
        <div className="space-y-2">
          <Label>Slug</Label>
          <Input {...form.register("slug")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} />
      </div>
      <UploadField
        label="Project image"
        folder="portfolio/projects"
        accept="image/*"
        value={form.watch("imageUrl")}
        onChange={(url) => form.setValue("imageUrl", url, { shouldDirty: true })}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Live URL</Label>
          <Input {...form.register("liveUrl")} />
        </div>
        <div className="space-y-2">
          <Label>Repo URL</Label>
          <Input {...form.register("repoUrl")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Tags</Label>
        <Input placeholder="Next.js, Prisma, Design" {...form.register("tags")} />
      </div>
      <div className="space-y-2">
        <Label>Details</Label>
        <Textarea {...form.register("content")} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          className="h-10 rounded-md border bg-background px-3 text-sm"
          {...form.register("status")}
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
        <div className="flex gap-2">
          {project?.id ? (
            <Button type="button" variant="destructive" onClick={remove}>
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          ) : null}
          <Button type="submit" disabled={form.formState.isSubmitting}>
            Save project
          </Button>
        </div>
      </div>
    </form>
  );
}

export function ProjectManager({ projects }: { projects: ProjectAdminItem[] }) {
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const selected = projects.find((project) => project.id === selectedId);
  const items = useMemo<SortableItem[]>(
    () =>
      projects.map((project) => ({
        id: project.id,
        title: project.title,
        subtitle: project.description,
        status: project.status,
      })),
    [projects],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="space-y-4">
        <Button type="button" variant="outline" onClick={() => setSelectedId(undefined)}>
          <Plus className="h-4 w-4" />
          New project
        </Button>
        <SortableList
          items={items}
          selectedId={selectedId}
          onSelect={(item) => setSelectedId(item.id)}
          onReorder={reorderProjectsAction}
        />
      </div>
      <ProjectForm
        key={selected?.id ?? "new-project"}
        project={selected}
        onReset={() => setSelectedId(undefined)}
      />
    </div>
  );
}
