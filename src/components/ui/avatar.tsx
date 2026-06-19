import { avatarUrl, cn, initials } from "@/lib/utils";

export function Avatar({
  name,
  src,
  size = 40,
  className,
}: {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-xs font-semibold text-muted-foreground ring-1 ring-border",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <img
        src={src ?? avatarUrl(name)}
        alt={name}
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
      <span className="sr-only">{initials(name)}</span>
    </span>
  );
}
