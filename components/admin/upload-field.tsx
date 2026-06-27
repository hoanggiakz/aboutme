"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function UploadField({
  label,
  folder,
  value,
  onChange,
  accept,
}: {
  label: string;
  folder: string;
  value?: string | null;
  onChange: (url: string, fileName?: string) => void;
  accept?: string;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFile(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Upload failed.");
      onChange(payload.url, file.name);
      toast.success("Upload complete.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder="https://..."
        />
        <Button asChild variant="outline" className="relative">
          <label>
            <UploadCloud className="h-4 w-4" />
            {uploading ? "Uploading" : "Upload"}
            <input
              className="sr-only"
              type="file"
              accept={accept}
              disabled={uploading}
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
          </label>
        </Button>
      </div>
    </div>
  );
}
