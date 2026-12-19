"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import posthog from "posthog-js";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, parse } from "date-fns";
import { ptBR } from "date-fns/locale";
import { toast } from "sonner";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  GripVerticalIcon,
} from "lucide-react";
import { addExperience, editExperience, removeExperience } from "@/app/dashboard/actions";
import { maxExperienceImages } from "@/lib/experience-images";
import { experienceSchema, type ExperienceInput } from "@/lib/schemas/dashboard";
import { createClient } from "@/lib/supabase/client";
import type { Experience } from "@/lib/supabase/services/experience";

type Props = {
  experiences: Experience[];
};

const imageExtensions = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);
const maxImageSize = 5 * 1024 * 1024;

function toDisplayDate(iso: string | null): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function toIsoDate(display: string): string | null {
  const cleaned = display.replace(/\D/g, "");
  if (cleaned.length !== 8) return null;
  const d = cleaned.slice(0, 2);
  const m = cleaned.slice(2, 4);
  const y = cleaned.slice(4, 8);
  return `${y}-${m}-${d}`;
}

function SortableItem({
  experience,
  onEdit,
  onDelete,
  isPending,
}: {
  experience: Experience;
  onEdit: (e: Experience) => void;
  onDelete: (id: string) => void;
  isPending: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: experience.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex flex-col gap-2 rounded-lg border p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2 min-w-0">
          <button
            className="mt-0.5 cursor-grab text-muted-foreground hover:text-foreground"
            {...attributes}
            {...listeners}
          >
            <GripVerticalIcon className="size-4" />
          </button>
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="text-sm font-medium truncate">{experience.title}</span>
            <span className="text-xs text-muted-foreground">
              {experience.company} · {experience.location}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Button variant="ghost" size="icon-sm" onClick={() => onEdit(experience)}>
            <PencilIcon className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onDelete(experience.id)}
            disabled={isPending}
          >
            <TrashIcon className="size-3.5" />
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground pl-6">
        <span>
          {format(parse(experience.from_date, "yyyy-MM-dd", new Date()), "MMM, yyyy", {
            locale: ptBR,
          })}
          {" – "}
          {experience.is_current
            ? "Presente"
            : experience.to_date
              ? format(parse(experience.to_date, "yyyy-MM-dd", new Date()), "MMM, yyyy", {
                  locale: ptBR,
                })
              : ""}
        </span>
      </div>
      {experience.description && (
        <p className="text-xs text-muted-foreground line-clamp-2 pl-6">{experience.description}</p>
      )}
    </div>
  );
}

export function ExperienceCard({ experiences: initial }: Props) {
  const [experiences, setExperiences] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const isPostHogConfigured =
    Boolean(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) &&
    Boolean(process.env.NEXT_PUBLIC_POSTHOG_HOST);

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ExperienceInput>({
    resolver: zodResolver(experienceSchema),
    defaultValues: {
      title: "",
      company: "",
      location: "",
      description: "",
      images: [],
      from_date: "",
      to_date: null,
      is_current: false,
      sort_order: 0,
    },
  });

  const watchIsCurrent = watch("is_current");
  const images = watch("images") ?? [];
  const isBusy = isUploading || isPending;

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleAdd() {
    setEditingId(null);
    reset({
      title: "",
      company: "",
      location: "",
      description: "",
      images: [],
      from_date: "",
      to_date: null,
      is_current: false,
      sort_order: experiences.length,
    });
    setOpen(true);
  }

  function handleEdit(e: Experience) {
    setEditingId(e.id);
    reset({
      title: e.title,
      company: e.company,
      location: e.location,
      description: e.description,
      images: e.images ?? [],
      from_date: toDisplayDate(e.from_date),
      to_date: toDisplayDate(e.to_date),
      is_current: e.is_current,
      sort_order: e.sort_order,
    });
    setOpen(true);
  }

  async function uploadImages(files: File[]) {
    if (files.length === 0 || isBusy) return;
    if (images.length + files.length > maxExperienceImages) {
      toast.error(`Adicione até ${maxExperienceImages} fotos por experiência.`);
      return;
    }
    if (files.some((file) => !imageExtensions.has(file.type) || file.size > maxImageSize)) {
      toast.error("Escolha fotos JPG, PNG, WebP ou AVIF de até 5 MB cada.");
      return;
    }

    setIsUploading(true);
    try {
      const storage = createClient().storage.from("1manuelcdev-portfolio-media");
      const uploaded = await Promise.allSettled(
        files.map(async (file) => {
          const path = `experiences/${crypto.randomUUID()}.${imageExtensions.get(file.type)}`;
          const { error } = await storage.upload(path, file);
          if (error) throw error;
          const { data } = storage.getPublicUrl(path);
          return { url: data.publicUrl, alt: "" };
        }),
      );
      const added = uploaded.flatMap((result) =>
        result.status === "fulfilled" ? [result.value] : [],
      );
      setValue("images", [...images, ...added], { shouldDirty: true, shouldValidate: true });
      if (added.length < files.length) {
        toast.error(
          "Algumas fotos não puderam ser enviadas. Tente adicionar essas fotos novamente.",
        );
      }
    } catch {
      toast.error("Erro ao enviar as fotos. Tente novamente.");
    } finally {
      setIsUploading(false);
    }
  }

  function onSubmit(data: ExperienceInput) {
    if (isBusy) return;
    const payload = {
      title: data.title,
      company: data.company,
      location: data.location,
      description: data.description ?? "",
      // Keep text-only edits compatible with a database awaiting the gallery migration.
      ...(data.images?.length || experiences.find((exp) => exp.id === editingId)?.images?.length
        ? { images: data.images ?? [] }
        : {}),
      from_date: toIsoDate(data.from_date) ?? "",
      to_date: data.is_current ? null : toIsoDate(data.to_date ?? ""),
      is_current: data.is_current ?? false,
      sort_order: data.sort_order ?? 0,
    };

    startTransition(async () => {
      const toastId = toast.loading("Salvando...");
      try {
        if (editingId) {
          await editExperience(editingId, payload);
          setExperiences((prev) =>
            prev.map((e) => (e.id === editingId ? { ...e, ...payload } : e)),
          );
          if (isPostHogConfigured) {
            posthog.capture("experience_updated", { is_current: payload.is_current });
          }
        } else {
          const created = await addExperience(payload);
          setExperiences((prev) => [...prev, created]);
          if (isPostHogConfigured) {
            posthog.capture("experience_created", { is_current: payload.is_current });
          }
        }
        toast.success("Salvo com sucesso!", { id: toastId });
        setOpen(false);
      } catch {
        toast.error("Erro ao salvar", { id: toastId });
      }
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const toastId = toast.loading("Removendo...");
      try {
        await removeExperience(id);
        setExperiences((prev) => prev.filter((e) => e.id !== id));
        if (isPostHogConfigured) {
          posthog.capture("experience_deleted");
        }
        toast.success("Removido!", { id: toastId });
      } catch {
        toast.error("Erro ao remover", { id: toastId });
      }
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = experiences.findIndex((e) => e.id === active.id);
    const newIndex = experiences.findIndex((e) => e.id === over.id);
    const reordered = arrayMove(experiences, oldIndex, newIndex);

    setExperiences(reordered);

    const toastId = toast.loading("Salvando ordem...");

    startTransition(async () => {
      try {
        await Promise.all(reordered.map((e, i) => editExperience(e.id, { sort_order: i })));
        if (isPostHogConfigured) {
          posthog.capture("experience_reordered", { experience_count: reordered.length });
        }
        toast.success("Ordem atualizada!", { id: toastId });
      } catch {
        setExperiences(experiences);
        toast.error("Erro ao salvar ordem", { id: toastId });
      }
    });
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Experiências</CardTitle>
        <Dialog
          open={open}
          onOpenChange={(next) => {
            if (!isBusy) setOpen(next);
          }}
        >
          <DialogTrigger asChild>
            <Button size="sm" onClick={handleAdd}>
              <PlusIcon className="size-4" />
              Adicionar
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingId ? "Editar Experiência" : "Nova Experiência"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
              <div className="grid gap-2">
                <Label>Título / Cargo *</Label>
                <Input {...register("title")} aria-invalid={!!errors.title} />
                {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
              </div>
              <div className="grid gap-2">
                <Label>Empresa *</Label>
                <Input {...register("company")} aria-invalid={!!errors.company} />
                {errors.company && (
                  <p className="text-xs text-destructive">{errors.company.message}</p>
                )}
              </div>
              <div className="grid gap-2">
                <Label>Localização *</Label>
                <Input {...register("location")} aria-invalid={!!errors.location} />
                {errors.location && (
                  <p className="text-xs text-destructive">{errors.location.message}</p>
                )}
              </div>
              <div className="grid gap-2">
                <Label>Descrição</Label>
                <Textarea {...register("description")} />
              </div>
              <fieldset className="grid min-w-0 gap-3" disabled={isBusy}>
                <legend className="mb-2 text-sm font-medium">Fotos</legend>
                <p className="text-xs text-muted-foreground">
                  Até {maxExperienceImages} fotos de 5 MB. As fotos aparecem nesta ordem no
                  portfólio.
                </p>
                {images.map((image, index) => (
                  <div
                    key={image.url}
                    className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-2"
                  >
                    <div className="relative size-12 overflow-hidden rounded-md bg-muted">
                      <Image src={image.url} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                    <Input
                      aria-label={`Texto alternativo da foto ${index + 1}`}
                      placeholder="Descreva a foto"
                      maxLength={200}
                      value={image.alt}
                      onChange={(event) => {
                        const alt = event.currentTarget.value;
                        setValue(
                          "images",
                          images.map((item, i) => (i === index ? { ...item, alt } : item)),
                        );
                      }}
                    />
                    <div className="flex">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Mover foto ${index + 1} para cima`}
                        disabled={index === 0}
                        onClick={() => setValue("images", arrayMove(images, index, index - 1))}
                      >
                        <ArrowUpIcon className="size-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Mover foto ${index + 1} para baixo`}
                        disabled={index === images.length - 1}
                        onClick={() => setValue("images", arrayMove(images, index, index + 1))}
                      >
                        <ArrowDownIcon className="size-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remover foto ${index + 1}`}
                        onClick={() =>
                          setValue(
                            "images",
                            images.filter((item) => item.url !== image.url),
                          )
                        }
                      >
                        <TrashIcon className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
                {images.length < maxExperienceImages && (
                  <Input
                    aria-label="Adicionar fotos à experiência"
                    type="file"
                    accept={Array.from(imageExtensions.keys()).join(",")}
                    multiple
                    onChange={(event) => {
                      const files = Array.from(event.currentTarget.files ?? []);
                      event.currentTarget.value = "";
                      void uploadImages(files);
                    }}
                  />
                )}
                {isUploading && (
                  <p role="status" className="text-xs text-muted-foreground">
                    Enviando fotos…
                  </p>
                )}
                {errors.images?.message && (
                  <p className="text-xs text-destructive">{errors.images.message}</p>
                )}
              </fieldset>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label>Data início *</Label>
                  <Input
                    placeholder="dd/mm/aaaa"
                    {...register("from_date")}
                    aria-invalid={!!errors.from_date}
                  />
                  {errors.from_date && (
                    <p className="text-xs text-destructive">{errors.from_date.message}</p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label>Data fim</Label>
                  <Input
                    placeholder="dd/mm/aaaa"
                    disabled={watchIsCurrent}
                    {...register("to_date")}
                    aria-invalid={!!errors.to_date}
                  />
                  {errors.to_date && (
                    <p className="text-xs text-destructive">{errors.to_date.message}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label>Emprego atual</Label>
                <Controller
                  control={control}
                  name="is_current"
                  render={({ field }) => (
                    <Switch
                      checked={field.value}
                      onCheckedChange={(checked) => {
                        field.onChange(checked);
                        if (checked) {
                          setValue("to_date", null, { shouldValidate: true });
                        }
                      }}
                    />
                  )}
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" type="button" disabled={isBusy}>
                    Cancelar
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={isBusy}>
                  {isPending ? "Salvando..." : "Salvar"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext
            items={experiences.map((e) => e.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-3">
              {experiences.length === 0 && (
                <p className="text-sm text-muted-foreground">Nenhuma experiência cadastrada.</p>
              )}
              {experiences.map((e) => (
                <SortableItem
                  key={e.id}
                  experience={e}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isPending={isPending}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </CardContent>
    </Card>
  );
}
