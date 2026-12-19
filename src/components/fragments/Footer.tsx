import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import type { HeroContent } from "@/lib/supabase/services/hero";

type Props = {
  content: HeroContent | null;
};

export function Footer({ content }: Props) {
  return (
    <footer className="mt-12 border-t border-[#24252d]">
      <div className="mx-auto flex w-[min(100%_-_64px,1280px)] flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between max-[850px]:w-[min(100%_-_40px,680px)] max-[600px]:w-[min(100%_-_48px,480px)] max-[600px]:gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium">{content?.title ?? "1manuelcdev"}</span>
          <span className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} 1manuelcdev
          </span>
        </div>

        {content && (
          <div className="flex items-center gap-4">
            <Link
              href={content.github_url}
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <FaGithub className="size-4" />
            </Link>
            <Link
              href={content.linkedin_url}
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <FaLinkedin className="size-4" />
            </Link>
            <Link
              href={content.instagram_url}
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <FaInstagram className="size-4" />
            </Link>
          </div>
        )}

        <Link
          href="/dashboard"
          className="text-xs text-muted-foreground/40 transition-colors hover:text-muted-foreground"
        >
          gerenciar
        </Link>
      </div>
    </footer>
  );
}
