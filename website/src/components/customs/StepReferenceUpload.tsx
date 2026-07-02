'use client';

import { useCallback, useRef, useState } from 'react';
import { Upload, X, ImageIcon } from 'lucide-react';
import { useCustomOrderStore } from '@/stores/custom-order-store';

const MAX_FILES = 5;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export default function StepReferenceUpload() {
  const {
    referenceImages,
    additionalNotes,
    addReferenceImage,
    removeReferenceImage,
    setAdditionalNotes,
    nextStep,
    prevStep,
  } = useCustomOrderStore();

  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | File[]) => {
      const fileArray = Array.from(files);
      for (const file of fileArray) {
        if (referenceImages.length >= MAX_FILES) break;
        if (ACCEPTED_TYPES.includes(file.type)) {
          addReferenceImage(file);
        }
      }
    },
    [addReferenceImage, referenceImages.length],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragActive(false);
      if (e.dataTransfer.files.length) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles],
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleBrowse = () => inputRef.current?.click();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      handleFiles(e.target.files);
      // Reset so the same file can be added again if removed
      e.target.value = '';
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
        Share Your Vision
      </h2>
      <p className="text-text-secondary mb-8">
        Upload sketches, inspo pics, or reference images so we can nail your design.
      </p>

      {/* Drag-and-drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleBrowse}
        className={`
          relative cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition-all duration-300
          ${
            dragActive
              ? 'border-neon-pink bg-neon-pink/5'
              : 'border-border hover:border-neon-pink/40 bg-surface'
          }
          ${referenceImages.length >= MAX_FILES ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <Upload className="mx-auto h-10 w-10 text-text-muted mb-3" />
        <p className="font-heading font-semibold text-white mb-1">
          Drag &amp; drop images here
        </p>
        <p className="text-sm text-text-muted">
          or <span className="text-neon-pink underline">browse files</span> · JPG, PNG, WebP · max {MAX_FILES} images
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          multiple
          onChange={handleInputChange}
          className="sr-only"
        />
      </div>

      {/* Uploaded previews */}
      {referenceImages.length > 0 && (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {referenceImages.map((file, idx) => (
            <div
              key={`${file.name}-${idx}`}
              className="relative group rounded-lg overflow-hidden border border-border bg-surface aspect-square"
            >
              {/* Preview thumbnail */}
              <ImagePreview file={file} />

              {/* Remove button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeReferenceImage(idx);
                }}
                className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-error/90 text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              {/* File name */}
              <div className="absolute inset-x-0 bottom-0 bg-obsidian/80 px-2 py-1">
                <p className="text-[10px] text-text-secondary truncate">{file.name}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-3 text-xs text-text-muted">
        {referenceImages.length}/{MAX_FILES} images uploaded
      </p>

      {/* Additional notes */}
      <div className="mt-8">
        <label className="block text-sm font-semibold text-text-secondary mb-1.5">
          Additional Notes
        </label>
        <textarea
          value={additionalNotes}
          onChange={(e) => setAdditionalNotes(e.target.value)}
          placeholder="Anything else you'd like us to know — stitch preferences, motifs, special requests…"
          rows={4}
          className="input-field resize-none"
        />
      </div>

      {/* Navigation */}
      <div className="mt-10 flex justify-between">
        <button type="button" onClick={prevStep} className="btn-secondary px-6">
          ← Back
        </button>
        <button type="button" onClick={nextStep} className="btn-primary px-8">
          Next →
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tiny helper to render an object-URL preview for a File              */
/* ------------------------------------------------------------------ */
function ImagePreview({ file }: { file: File }) {
  const [src, setSrc] = useState<string | null>(null);

  // Create object URL lazily
  if (!src) {
    const url = URL.createObjectURL(file);
    setSrc(url);
  }

  if (!src) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <ImageIcon className="h-8 w-8 text-text-muted" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={file.name}
      className="h-full w-full object-cover"
      onLoad={() => {
        // revoke not needed immediately — keep preview visible
      }}
    />
  );
}
