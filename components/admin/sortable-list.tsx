"use client";

import { useState, useTransition } from "react";
import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type SortableItem = {
  id: string;
  title: string;
  subtitle?: string | null;
  status: "DRAFT" | "PUBLISHED";
};

function Row({
  item,
  selected,
  onSelect,
}: {
  item: SortableItem;
  selected?: boolean;
  onSelect: (item: SortableItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "flex items-center gap-3 rounded-lg border bg-card p-3",
        selected && "ring-2 ring-ring",
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="cursor-grab"
        aria-label="Drag to reorder"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </Button>
      <button
        type="button"
        className="min-w-0 flex-1 text-left"
        onClick={() => onSelect(item)}
      >
        <span className="block truncate text-sm font-medium">{item.title}</span>
        {item.subtitle ? (
          <span className="block truncate text-xs text-muted-foreground">
            {item.subtitle}
          </span>
        ) : null}
      </button>
      <Badge>{item.status.toLowerCase()}</Badge>
    </div>
  );
}

export function SortableList({
  items: initialItems,
  selectedId,
  onSelect,
  onReorder,
}: {
  items: SortableItem[];
  selectedId?: string;
  onSelect: (item: SortableItem) => void;
  onReorder: (ids: string[]) => Promise<void>;
}) {
  const [items, setItems] = useState(initialItems);
  const [isPending, startTransition] = useTransition();
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);
    const nextItems = arrayMove(items, oldIndex, newIndex);
    setItems(nextItems);
    startTransition(() => {
      void onReorder(nextItems.map((item) => item.id));
    });
  }

  return (
    <div className="space-y-2">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map((item) => (
            <Row
              key={item.id}
              item={item}
              selected={selectedId === item.id}
              onSelect={onSelect}
            />
          ))}
        </SortableContext>
      </DndContext>
      {isPending ? (
        <p className="text-xs text-muted-foreground">Saving order...</p>
      ) : null}
    </div>
  );
}
