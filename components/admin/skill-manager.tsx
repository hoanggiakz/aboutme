"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import {
  deleteSkillAction,
  reorderSkillsAction,
  saveSkillAction,
} from "@/lib/actions/admin";
import { skillSchema } from "@/lib/validations/admin";
import { valuesToFormData } from "@/components/admin/form-helpers";
import { SortableList, type SortableItem } from "@/components/admin/sortable-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type SkillValues = z.input<typeof skillSchema>;

export type SkillAdminItem = SkillValues & {
  id: string;
  status: "DRAFT" | "PUBLISHED";
};

function emptySkill(): SkillValues {
  return {
    title: "",
    slug: "",
    description: "",
    category: "",
    icon: "",
    proficiency: 75,
    status: "DRAFT",
  };
}

function SkillForm({
  skill,
  onReset,
}: {
  skill?: SkillAdminItem;
  onReset: () => void;
}) {
  const router = useRouter();
  const form = useForm<SkillValues>({
    resolver: zodResolver(skillSchema),
    defaultValues: skill ?? emptySkill(),
  });

  async function onSubmit(values: SkillValues) {
    const result = await saveSkillAction(valuesToFormData(values));
    toast[result.ok ? "success" : "error"](result.message);
    router.refresh();
  }

  async function remove() {
    if (!skill?.id) return;
    await deleteSkillAction(skill.id);
    toast.success("Skill deleted.");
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
        <div className="space-y-2">
          <Label>Category</Label>
          <Input {...form.register("category")} />
        </div>
        <div className="space-y-2">
          <Label>Icon label</Label>
          <Input placeholder="TS" {...form.register("icon")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} />
      </div>
      <div className="space-y-2">
        <Label>Proficiency</Label>
        <Input type="number" min="1" max="100" {...form.register("proficiency")} />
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
          {skill?.id ? (
            <Button type="button" variant="destructive" onClick={remove}>
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          ) : null}
          <Button type="submit" disabled={form.formState.isSubmitting}>
            Save skill
          </Button>
        </div>
      </div>
    </form>
  );
}

export function SkillManager({ skills }: { skills: SkillAdminItem[] }) {
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const selected = skills.find((skill) => skill.id === selectedId);
  const items = useMemo<SortableItem[]>(
    () =>
      skills.map((skill) => ({
        id: skill.id,
        title: skill.title,
        subtitle: skill.category,
        status: skill.status,
      })),
    [skills],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="space-y-4">
        <Button type="button" variant="outline" onClick={() => setSelectedId(undefined)}>
          <Plus className="h-4 w-4" />
          New skill
        </Button>
        <SortableList
          items={items}
          selectedId={selectedId}
          onSelect={(item) => setSelectedId(item.id)}
          onReorder={reorderSkillsAction}
        />
      </div>
      <SkillForm
        key={selected?.id ?? "new-skill"}
        skill={selected}
        onReset={() => setSelectedId(undefined)}
      />
    </div>
  );
}
