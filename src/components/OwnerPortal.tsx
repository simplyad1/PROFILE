import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  createProject,
  deleteProject,
  generateClientPitch,
  MAX_PROJECT_IMAGES,
  updateProject,
  uploadProjectImage,
  type Project,
  type ProjectCategory,
  type ProjectInput,
} from '@/lib/projects';

interface OwnerPortalProps {
  open: boolean;
  onClose: () => void;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  onSignOut: () => void;
}

const CATEGORIES: ProjectCategory[] = ['BUSINESS', 'WEB APP', 'GAMES'];

interface FormState {
  id: string | null;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  fullDescription: string;
  liveUrl: string;
  previewImage: string;
  images: string[];
  urlInput: string;
  techInput: string;
  visibility: 'public' | 'client-only';
}

const emptyForm: FormState = {
  id: null,
  title: '',
  category: 'BUSINESS',
  shortDescription: '',
  fullDescription: '',
  liveUrl: '',
  previewImage: '',
  images: [],
  urlInput: '',
  techInput: '',
  visibility: 'public',
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function OwnerPortal({
  open,
  onClose,
  projects,
  setProjects,
  onSignOut,
}: OwnerPortalProps) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setForm(emptyForm);
      setShowForm(false);
      setFormError(null);
      setActionError(null);
    }
  }, [open]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleFiles = async (files: File[]) => {
    if (uploading) return;
    const remaining = MAX_PROJECT_IMAGES - form.images.length;
    const selected = files
      .filter((file) => file.type.startsWith('image/'))
      .slice(0, remaining);
    if (selected.length === 0) return;

    setUploading(true);
    setFormError(null);
    try {
      for (const file of selected) {
        const dataUrl = await readFileAsDataUrl(file);
        const publicUrl = await uploadProjectImage(dataUrl, file.name, file.type);
        setForm((current) =>
          current.images.length >= MAX_PROJECT_IMAGES
            ? current
            : { ...current, images: [...current.images, publicUrl] },
        );
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Unable to upload image',
      );
    } finally {
      setUploading(false);
    }
  };

  const addUrl = () => {
    const url = form.urlInput.trim();
    if (!url || form.images.length >= MAX_PROJECT_IMAGES) return;
    setForm((f) => ({ ...f, images: [...f.images, url], urlInput: '' }));
  };

  const removeImage = (index: number) => {
    setForm((f) => ({
      ...f,
      images: f.images.filter((_, i) => i !== index),
    }));
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    void handleFiles(Array.from(e.dataTransfer.files ?? []));
  };

  const onUrlPaste = (e: ChangeEvent<HTMLInputElement>) => {
    set('urlInput', e.target.value);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const techStack = form.techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const input: ProjectInput = {
      title: form.title,
      category: form.category,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription,
      liveUrl: form.liveUrl,
      images: form.images.slice(0, MAX_PROJECT_IMAGES),
      techStack,
      visibility: form.visibility,
    };

    setSaving(true);
    setFormError(null);
    try {
      const saved = form.id
        ? await updateProject(form.id, input)
        : await createProject(input);
      setProjects((current) =>
        [saved, ...current.filter((project) => project.id !== saved.id)].sort(
          (a, b) => b.createdAt - a.createdAt,
        ),
      );
      setForm(emptyForm);
      setShowForm(false);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Unable to save project',
      );
    } finally {
      setSaving(false);
    }
  };

  const edit = (p: Project) => {
    const gallery = (p.images ?? []).filter(Boolean);
    if (gallery.length === 0 && p.previewImage) gallery.push(p.previewImage);

    setForm({
      id: p.id,
      title: p.title,
      category: p.category,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      liveUrl: p.liveUrl,
      previewImage: p.previewImage,
      images: gallery.slice(0, MAX_PROJECT_IMAGES),
      urlInput: '',
      techInput: p.techStack.join(', '),
      visibility: p.visibility,
    });
    setShowForm(true);
  };

  const remove = (id: string) => {
    setActionError(null);
    deleteProject(id)
      .then(() =>
        setProjects((current) => current.filter((project) => project.id !== id)),
      )
      .catch((error: unknown) =>
        setActionError(
          error instanceof Error ? error.message : 'Unable to delete project',
        ),
      );
  };

  const toggleVisibility = (id: string) => {
    const project = projects.find((item) => item.id === id);
    if (!project) return;

    const input: ProjectInput = {
      title: project.title,
      category: project.category,
      shortDescription: project.shortDescription,
      fullDescription: project.fullDescription,
      liveUrl: project.liveUrl,
      images: project.images ?? [],
      techStack: project.techStack,
      visibility: project.visibility === 'public' ? 'client-only' : 'public',
    };
    setActionError(null);
    updateProject(id, input)
      .then((updated) =>
        setProjects((current) =>
          current.map((item) => (item.id === id ? updated : item)),
        ),
      )
      .catch((error: unknown) =>
        setActionError(
          error instanceof Error ? error.message : 'Unable to update project',
        ),
      );
  };

  const copyPitch = async (p: Project) => {
    const text = generateClientPitch(p);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(p.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-jet px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-acid';

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-charcoal"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] p-6">
              <div>
                <p className="font-mono text-xs text-acid">🔓 OWNER PORTAL</p>
                <h2 className="mt-1 font-display text-2xl text-white">
                  MANAGE YOUR WORK
                </h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-full border border-white/10 p-2.5 text-white/70 transition-colors hover:border-acid hover:text-acid"
                aria-label="Close portal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {!showForm && (
                <button
                  onClick={() => {
                    setForm(emptyForm);
                    setFormError(null);
                    setShowForm(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-acid py-4 font-condensed text-sm font-semibold tracking-[0.15em] text-jet transition-transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Plus size={16} /> UPLOAD NEW WORK
                </button>
              )}

              {showForm && (
                <form
                  onSubmit={submit}
                  className="space-y-4 rounded-2xl border border-white/10 bg-[#121212] p-5"
                >
                  <p className="font-mono text-xs tracking-widest text-acid">
                    {form.id ? 'EDIT PROJECT' : 'NEW PROJECT'}
                  </p>

                  <input
                    required
                    value={form.title}
                    onChange={(e) => set('title', e.target.value)}
                    placeholder="Project title"
                    className={inputCls}
                  />

                  <div className="flex gap-2">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => set('category', c)}
                        className={`flex-1 rounded-full px-3 py-2 font-mono text-[11px] tracking-wider transition-colors ${
                          form.category === c
                            ? 'bg-acid text-jet'
                            : 'border border-white/10 text-white/50 hover:text-white'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <input
                    required
                    value={form.shortDescription}
                    onChange={(e) => set('shortDescription', e.target.value)}
                    placeholder="Short description (one line)"
                    className={inputCls}
                  />
                  <textarea
                    required
                    value={form.fullDescription}
                    onChange={(e) => set('fullDescription', e.target.value)}
                    placeholder="Full description"
                    rows={3}
                    className={`${inputCls} resize-none`}
                  />
                  <input
                    required
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => set('liveUrl', e.target.value)}
                    placeholder="https://live-site-url.com"
                    className={inputCls}
                  />

                  {/* Gallery: drag-drop / paste URL, up to 10 screenshots */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    onClick={() =>
                      !uploading &&
                      form.images.length < MAX_PROJECT_IMAGES &&
                      fileInput.current?.click()
                    }
                    className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
                      dragging
                        ? 'border-acid bg-acid/5'
                        : 'border-white/15 hover:border-acid/50'
                    } ${
                      form.images.length >= MAX_PROJECT_IMAGES
                        ? 'cursor-not-allowed opacity-40'
                        : ''
                    }`}
                  >
                    <Upload size={20} className="text-acid" />
                    <p className="font-mono text-[11px] text-white/50">
                      {uploading
                        ? 'UPLOADING SCREENSHOTS...'
                        : 'DRAG & DROP SCREENSHOTS HERE — OR CLICK TO BROWSE'}
                    </p>
                    <p className="font-mono text-[10px] tracking-widest text-acid">
                      {form.images.length} / {MAX_PROJECT_IMAGES}
                    </p>
                    <input
                      ref={fileInput}
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploading}
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files ?? []);
                        e.target.value = '';
                        void handleFiles(files);
                      }}
                    />
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={form.urlInput}
                      onChange={onUrlPaste}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addUrl();
                        }
                      }}
                      placeholder="…or paste an image URL"
                      disabled={form.images.length >= MAX_PROJECT_IMAGES}
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={addUrl}
                      disabled={
                        form.images.length >= MAX_PROJECT_IMAGES ||
                        form.urlInput.trim().length === 0
                      }
                      className="shrink-0 rounded-xl border border-white/15 px-4 font-mono text-[11px] tracking-widest text-white/70 transition-colors hover:border-acid hover:text-acid disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      ADD
                    </button>
                  </div>

                  {form.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {form.images.map((src, i) => (
                        <div
                          key={`${i}-${src.slice(0, 32)}`}
                          className="group relative overflow-hidden rounded-lg border border-white/10"
                        >
                          <img
                            src={src}
                            alt={`Screenshot ${i + 1}`}
                            className="aspect-video w-full object-cover"
                            onError={() => removeImage(i)}
                          />
                          <span className="absolute left-1 top-1 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] text-white">
                            {i + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeImage(i)}
                            className="absolute right-1 top-1 rounded-full bg-black/70 p-1 text-white/80 transition-colors hover:bg-red-500/80 hover:text-white"
                            aria-label={`Remove screenshot ${i + 1}`}
                          >
                            <X size={11} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <input
                    value={form.techInput}
                    onChange={(e) => set('techInput', e.target.value)}
                    placeholder="Tech stack tags (comma separated: React, TypeScript)"
                    className={inputCls}
                  />

                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-jet px-4 py-3">
                    <span className="font-mono text-xs text-white/60">
                      {form.visibility === 'public' ? 'PUBLIC' : 'CLIENT-ONLY'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          'visibility',
                          form.visibility === 'public' ? 'client-only' : 'public',
                        )
                      }
                      className={`relative h-6 w-11 rounded-full transition-colors ${
                        form.visibility === 'public' ? 'bg-acid' : 'bg-white/15'
                      }`}
                      aria-label="Toggle visibility"
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                          form.visibility === 'public' ? 'left-[22px]' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="submit"
                      disabled={saving || uploading}
                      className="flex-1 rounded-xl bg-acid py-3.5 font-condensed text-sm font-semibold tracking-[0.15em] text-jet transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {saving
                        ? 'SAVING...'
                        : form.id
                          ? 'SAVE CHANGES'
                          : 'PUBLISH PROJECT'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="rounded-xl border border-white/15 px-5 font-condensed text-sm tracking-[0.15em] text-white/70 transition-colors hover:border-acid hover:text-acid"
                    >
                      CANCEL
                    </button>
                  </div>
                  {formError && (
                    <p role="alert" className="font-mono text-xs text-red-400">
                      {formError}
                    </p>
                  )}
                </form>
              )}

              {actionError && (
                <p role="alert" className="font-mono text-xs text-red-400">
                  {actionError}
                </p>
              )}

              {projects.length === 0 && !showForm && (
                <p className="py-10 text-center font-mono text-xs tracking-wider text-white/30">
                  NO PROJECTS YET — UPLOAD YOUR FIRST BUILD ABOVE.
                </p>
              )}

              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#121212] p-4"
                >
                  {p.previewImage && (
                    <img
                      src={p.previewImage}
                      alt={p.title}
                      className="h-16 w-24 shrink-0 rounded-lg object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="truncate font-condensed text-base font-semibold text-white">
                        {p.title}
                      </h4>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] tracking-widest ${
                          p.visibility === 'public'
                            ? 'bg-acid/15 text-acid'
                            : 'bg-white/10 text-white/50'
                        }`}
                      >
                        {p.visibility === 'public' ? 'PUBLIC' : 'CLIENT-ONLY'}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-white/40">
                      {p.category} • {p.liveUrl.replace(/^https?:\/\//, '')}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <button
                        onClick={() => edit(p)}
                        className="flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-white/60 transition-colors hover:border-acid hover:text-acid"
                      >
                        <Pencil size={11} /> EDIT
                      </button>
                      <button
                        onClick={() => toggleVisibility(p.id)}
                        className="flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-white/60 transition-colors hover:border-acid hover:text-acid"
                      >
                        {p.visibility === 'public' ? (
                          <EyeOff size={11} />
                        ) : (
                          <Eye size={11} />
                        )}
                        VISIBILITY
                      </button>
                      <button
                        onClick={() => copyPitch(p)}
                        className="flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-white/60 transition-colors hover:border-acid hover:text-acid"
                      >
                        {copiedId === p.id ? (
                          <Check size={11} />
                        ) : (
                          <Copy size={11} />
                        )}
                        {copiedId === p.id ? 'COPIED!' : 'COPY CLIENT PITCH'}
                      </button>
                      <button
                        onClick={() => remove(p.id)}
                        className="flex items-center gap-1 rounded-full border border-red-500/30 px-3 py-1.5 font-mono text-[10px] text-red-400 transition-colors hover:bg-red-500/10"
                      >
                        <Trash2 size={11} /> DELETE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.08] p-4">
              <button
                onClick={onSignOut}
                className="w-full rounded-xl border border-white/10 py-3 font-mono text-xs tracking-widest text-white/50 transition-colors hover:border-red-500/40 hover:text-red-400"
              >
                LOCK PORTAL
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
