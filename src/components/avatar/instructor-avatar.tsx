"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar";
import { cn } from "@/lib/utils";

type InstructorAvatarProps = {
  src: string;
  name: string;
  className?: string;
};

export function InstructorAvatar({
  src,
  name,
  className,
}: InstructorAvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Avatar
      size="lg"
      className={cn("size-16 ring-2 ring-background shadow-sm", className)}
    >
      <AvatarImage src={src} alt={`Інструктор ${name}`} />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
