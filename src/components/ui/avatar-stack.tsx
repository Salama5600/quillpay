import { cn } from "@/lib/utils";

export type AvatarStackItem = {
  src: string;
  alt: string;
};

export type AvatarStackProps = {
  avatars: AvatarStackItem[];
  size?: "sm" | "md";
  className?: string;
};

export function AvatarStack({
  avatars,
  size = "sm",
  className,
}: AvatarStackProps) {
  const dimensions = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div className={cn("flex items-center -space-x-2", className)}>
      {avatars.map((avatar) => (
        <img
          key={avatar.src}
          src={avatar.src}
          alt={avatar.alt}
          width={size === "sm" ? 32 : 40}
          height={size === "sm" ? 32 : 40}
          loading="lazy"
          decoding="async"
          className={cn(
            dimensions,
            "rounded-full border-2 border-white object-cover shadow-xs"
          )}
        />
      ))}
    </div>
  );
}
