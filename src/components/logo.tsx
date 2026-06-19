import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  showText = true,
}: {
  className?: string;
  href?: string;
  showText?: boolean;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-fuchsia-500 to-accent text-white shadow-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 2l2.4 5.2L20 8.2l-4 4 1 5.8-5-2.8-5 2.8 1-5.8-4-4 5.6-1z"
            fill="currentColor"
          />
        </svg>
      </span>
      {showText && (
        <span className="text-lg font-bold tracking-tight">
          Smarty<span className="text-primary">Squad</span>
        </span>
      )}
    </Link>
  );
}
