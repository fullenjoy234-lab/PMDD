"use client";

import { FileText, Loader2, Upload } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

const ACCEPT = ".txt,.csv,.json,.pdf,application/pdf";

interface CorpusUploadProps {
  onUploaded: (corpusId: string) => void;
  keywords: string;
  onKeywordsChange: (v: string) => void;
}

export function CorpusUpload({
  onUploaded,
  keywords,
  onKeywordsChange,
}: CorpusUploadProps) {
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filename, setFilename] = useState<string | null>(null);

  const upload = useCallback(
    async (file: File) => {
      setLoading(true);
      setError(null);
      setFilename(file.name);

      const form = new FormData();
      form.append("file", file);
      form.append("keywords", keywords);

      try {
        const res = await fetch("/api/upload", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Upload failed");
        onUploaded(data.corpusId);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setLoading(false);
      }
    },
    [keywords, onUploaded]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) upload(file);
    },
    [upload]
  );

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium">
        Target keywords (comma-separated)
        <input
          type="text"
          value={keywords}
          onChange={(e) => onKeywordsChange(e.target.value)}
          placeholder="reform, accountability, governance"
          className="mt-1 w-full rounded-xl border border-[var(--pmdd-border)] bg-[var(--pmdd-surface)] px-4 py-2 text-sm backdrop-blur focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
        />
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "glass relative flex min-h-[180px] flex-col items-center justify-center gap-3 border-2 border-dashed p-8 transition-colors",
          dragging && "border-cyan-500/60 bg-cyan-500/5",
          loading && "pointer-events-none opacity-60"
        )}
      >
        <input
          type="file"
          accept={ACCEPT}
          className="absolute inset-0 cursor-pointer opacity-0"
          disabled={loading}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) upload(file);
          }}
          aria-label="Upload corpus file"
        />
        {loading ? (
          <Loader2 className="h-10 w-10 animate-spin text-cyan-400" />
        ) : (
          <Upload className="h-10 w-10 text-cyan-400" />
        )}
        <p className="text-center font-medium">Drop corpus here or click to browse</p>
        <p className="text-center text-xs opacity-60">
          Supports TXT, CSV, JSON, PDF — text extracted automatically
        </p>
        {filename && (
          <p className="flex items-center gap-2 text-sm text-cyan-400">
            <FileText className="h-4 w-4" />
            {filename}
          </p>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
