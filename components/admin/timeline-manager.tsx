"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import {
  deleteTimelineAction,
  reorderTimelineAction,
  saveTimelineAction,
} from "@/lib/actions/admin";
import { timelineSchema } from "@/lib/validations/admin";
import { valuesToFormData } from "@/components/admin/form-helpers";
import { SortableList, type SortableItem } from "@/components/admin/sortable-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TimelineValues = z.input<typeof timelineSchema>;

export type TimelineAdminItem = TimelineValues & {
  id: string;
  status: "DRAFT" | "PUBLISHED";
};

function emptyTimeline(): TimelineValues {
  return {
    title: "",
    slug: "",
    description: "",
    content: "",
    company: "",
    location: "",
    startDate: "",
    endDate: "",
    status: "DRAFT",
  };
}

function TimelineForm({
  item,
  onReset,
}: {
  item?: TimelineAdminItem;
  onReset: () => void;
}) {
  const router = useRouter();
  const form = useForm<TimelineValues>({
    resolver: zodResolver(timelineSchema),
    defaultValues: item ?? emptyTimeline(),
  });

  async function onSubmit(values: TimelineValues) {
    const result = await saveTimelineAction(valuesToFormData(values));
    toast[result.ok ? "success" : "error"](result.message);
    router.refresh();
  }

  async function remove() {
    if (!item?.id) return;
    await deleteTimelineAction(item.id);
    toast.success("Timeline item deleted.");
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
          <Label>Company</Label>
          <Input {...form.register("company")} />
        </div>
        <div className="space-y-2">
          <Label>Location</Label>
          <Input {...form.register("location")} />
        </div>
        <div className="space-y-2">
          <Label>Start date</Label>
          <Input type="date" {...form.register("startDate")} />
        </div>
        <div className="space-y-2">
          <Label>End date</Label>
          <Input type="date" {...form.register("endDate")} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} />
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
          {item?.id ? (
            <Button type="button" variant="destructive" onClick={remove}>
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          ) : null}
          <Button type="submit" disabled={form.formState.isSubmitting}>
            Save item
          </Button>
        </div>
      </div>
    </form>
  );
}

export function TimelineManager({
  timeline,
}: {
  timeline: TimelineAdminItem[];
}) {
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const selected = timeline.find((item) => item.id === selectedId);
  const items = useMemo<SortableItem[]>(
    () =>
      timeline.map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.company,
        status: item.status,
      })),
    [timeline],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="space-y-4">
        <Button type="button" variant="outline" onClick={() => setSelectedId(undefined)}>
          <Plus className="h-4 w-4" />
          New item
        </Button>
        <SortableList
          items={items}
          selectedId={selectedId}
          onSelect={(item) => setSelectedId(item.id)}
          onReorder={reorderTimelineAction}
        />
      </div>
      <TimelineForm
        key={selected?.id ?? "new-timeline"}
        item={selected}
        onReset={() => setSelectedId(undefined)}
      />
    </div>
  );
}
