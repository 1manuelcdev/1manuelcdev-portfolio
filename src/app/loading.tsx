import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[9999] grid place-items-center bg-background motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
      role="status"
      aria-label="Carregando página"
    >
      <Spinner className="size-11 text-primary" aria-hidden="true" />
      <span className="sr-only">Carregando página…</span>
    </div>
  );
}
