import { initials, chipColor } from "@/lib/format";

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 36 }: AvatarProps) {
  return (
    <span
      className="inline-flex flex-shrink-0 items-center justify-center rounded-full font-medium text-text-inverse"
      style={{
        width: size,
        height: size,
        backgroundColor: chipColor(name),
        fontSize: size * 0.4,
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
