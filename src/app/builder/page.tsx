"use client";

import { useMemo, useState } from "react";
import { Plus, Download, ChevronDown, ChevronRight, Trash2, GripVertical } from "lucide-react";
import { downloadVectorPdf } from "./pdf";
// @ts-ignore
import { X } from "lucide-react";

type SectionType =
  | "profile"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "certificates"
  | "languages";

type Section = {
  id: string;
  type: SectionType;
  title: string;
  collapsed: boolean;
  fields: { title?: string; subtitle?: string; description?: string };
};

const sectionCatalog: { type: SectionType; title: string; description: string }[] = [
  { type: "profile", title: "Profile", description: "Short summary about you" },
  { type: "education", title: "Education", description: "Schools, degrees, dates" },
  { type: "experience", title: "Professional Experience", description: "Jobs, internships" },
  { type: "skills", title: "Skills", description: "Technical and soft skills" },
  { type: "projects", title: "Projects", description: "Highlight your projects" },
  { type: "certificates", title: "Certificates", description: "Licenses, certifications" },
  { type: "languages", title: "Languages", description: "Spoken languages" },
];

function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function BuilderPage() {
  const [sections, setSections] = useState<Section[]>([
    { id: generateId("sec"), type: "profile", title: "Profile", collapsed: false, fields: { title: "Your name", subtitle: "Email • Phone", description: "Short profile" } },
    { id: generateId("sec"), type: "education", title: "Education", collapsed: false, fields: { title: "Education", subtitle: "School • Degree", description: "Description" } },
  ]);
  const [showModal, setShowModal] = useState(false);

  function addSection(type: SectionType) {
    const meta = sectionCatalog.find((s) => s.type === type)!;
    setSections((prev) => [
      ...prev,
      { id: generateId("sec"), type, title: meta.title, collapsed: false, fields: {} },
    ]);
    setShowModal(false);
  }

  // Drag and drop reorder
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  function onDragStart(index: number) { setDragIndex(index); }
  function onDragOver(e: React.DragEvent<HTMLDivElement>, overIndex: number) {
    e.preventDefault();
    if (dragIndex === null || dragIndex === overIndex) return;
    setSections((prev) => {
      const next = [...prev];
      const [item] = next.splice(dragIndex, 1);
      next.splice(overIndex, 0, item);
      return next;
    });
    setDragIndex(overIndex);
  }

  function toggleCollapse(id: string) {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, collapsed: !s.collapsed } : s)));
  }

  function removeSection(id: string) {
    setSections((prev) => prev.filter((s) => s.id !== id));
  }

  const previewHtml = useMemo(() => {
    // Minimal preview mock; in a real app, render actual content per section
    return (
      <div id="resume-page" className="mx-auto bg-white text-black w-[794px] h-[1123px] shadow-2xl print:shadow-none">
        <div className="p-8">
          {sections.map((s) => (
            <div key={s.id} className="mb-6">
              <div className="h-px bg-neutral-300 mb-2" />
              <div className="font-semibold tracking-wide text-neutral-900">{s.fields.title || s.title}</div>
              {s.fields.subtitle && <div className="text-neutral-700 text-xs">{s.fields.subtitle}</div>}
              {s.fields.description && <div className="text-neutral-600 text-sm">{s.fields.description}</div>}
            </div>
          ))}
        </div>
      </div>
    );
  }, [sections]);

  return (
    <div className="min-h-dvh w-full">
      <div className="mx-auto max-w-[1400px] px-6 py-6 flex gap-6">
        <div className="w-full lg:w-[440px] glass rounded-2xl p-4 border border-white/10 self-start">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Content</h2>
            <div className="flex items-center gap-2">
              <button aria-label="Add section" className="btn-outline px-3 py-1.5 rounded-md flex items-center gap-2" onClick={() => setShowModal(true)}>
                <Plus size={16} />
              </button>
              <button aria-label="Download" className="btn-primary px-3 py-1.5 rounded-md neon-ring flex items-center gap-2" onClick={() => downloadVectorPdf(sections)}>
                <Download size={16} color="#0b1220" />
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {sections.map((s, index) => (
              <div key={s.id} className="rounded-lg border border-white/10 overflow-hidden" draggable onDragStart={() => onDragStart(index)} onDragOver={(e) => onDragOver(e, index)}>
                <div className="flex items-center justify-between px-3 py-2 bg-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-white/60 cursor-grab active:cursor-grabbing" title="Drag"><GripVertical size={16} /></span>
                    <button aria-label="Toggle" className="text-white/70 hover:text-white transition-transform" onClick={() => toggleCollapse(s.id)}>
                      {s.collapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                    </button>
                    <div className="font-medium">{s.title}</div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <button aria-label="Delete" className="p-1 btn-outline rounded" onClick={() => removeSection(s.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className={`grid transition-all duration-300 ease-out ${s.collapsed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}>
                  <div className="overflow-hidden">
                  <div className="p-3 text-sm text-white/80">
                    <div className="grid grid-cols-2 gap-2">
                      <input className="bg-white/5 border border-white/10 rounded px-2 py-1" placeholder="Title" value={s.fields.title || ""} onChange={(e) => setSections((prev) => prev.map((x) => x.id === s.id ? { ...x, fields: { ...x.fields, title: e.target.value } } : x))} />
                      <input className="bg-white/5 border border-white/10 rounded px-2 py-1" placeholder="Subtitle" value={s.fields.subtitle || ""} onChange={(e) => setSections((prev) => prev.map((x) => x.id === s.id ? { ...x, fields: { ...x.fields, subtitle: e.target.value } } : x))} />
                    </div>
                    <textarea className="mt-2 w-full bg-white/5 border border-white/10 rounded px-2 py-2" rows={3} placeholder="Description" value={s.fields.description || ""} onChange={(e) => setSections((prev) => prev.map((x) => x.id === s.id ? { ...x, fields: { ...x.fields, description: e.target.value } } : x))} />
                  </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block flex-1">
          <div className="mx-auto w-max bg-[var(--card)] p-4 rounded-xl border border-white/10">
            {/* Printable area */}
            <div id="resume-preview" className="bg-white">
              {previewHtml}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-3xl rounded-2xl bg-[var(--background)] border border-white/10 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Add content</h3>
              <button aria-label="Close" className="btn-outline p-2 rounded-md" onClick={() => setShowModal(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {sectionCatalog.map((item) => (
                <button key={item.type} className="text-left rounded-xl border border-white/10 p-4 hover:bg-white/5 transition-colors" onClick={() => addSection(item.type)}>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-white/70 mt-1">{item.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`@media print { body { background: white !important; } .glass, .btn-primary, .btn-outline, .bg-neon-gradient, .bg-grid { box-shadow: none !important; background: none !important; } nav, aside, header, footer, button, .no-print { display: none !important; } #resume-preview { display: block !important; } }`}</style>
    </div>
  );
}

declare global {
  interface Window {
    html2canvas?: (el: HTMLElement) => Promise<HTMLCanvasElement>;
    jspdf?: { jsPDF: new (options?: { orientation?: string; unit?: string; format?: string }) => {
      internal: { pageSize: { getWidth: () => number; getHeight: () => number } };
      addImage: (imageData: string, format: string, x: number, y: number, width: number, height: number, alias?: string, compression?: string) => void;
      save: (filename: string) => void;
    } };
  }
}


