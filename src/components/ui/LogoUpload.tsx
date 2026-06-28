import { useRef, useState } from "react";
import { UploadCloud, ImageIcon, X } from "lucide-react";

interface LogoUploadProps {
  value: string | null; // data URL preview
  onChange: (dataUrl: string | null) => void;
}

const MAX_BYTES = 2 * 1024 * 1024; // 2MB

export function LogoUpload({ value, onChange }: LogoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleFile(file: File | undefined) {
    setError(null);
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("Use a PNG or JPG image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("File is larger than 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  }

  if (value) {
    return (
      <div className="flex items-center gap-4">
        <img
          src={value}
          alt="Organisation logo preview"
          className="h-16 w-16 rounded-md border border-border object-contain p-1"
        />
        <button
          type="button"
          onClick={() => onChange(null)}
          className="inline-flex items-center gap-1.5 text-sm text-destructive hover:underline"
        >
          <X size={14} aria-hidden="true" />
          Remove logo
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={[
          "flex w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed px-6 py-8 text-center transition-colors",
          dragOver
            ? "border-brand-primary bg-brand-primary/5"
            : "border-border bg-bg-subtle/50 hover:border-brand-primary/50",
        ].join(" ")}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
          {dragOver ? <ImageIcon size={20} /> : <UploadCloud size={20} />}
        </span>
        <span className="text-sm font-medium text-text-primary">
          Drag and drop your logo, or click to browse
        </span>
        <span className="text-xs text-text-secondary">
          PNG or JPG, up to 2MB
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {error && (
        <p className="mt-1.5 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
