"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

export interface TechStack {
  id: string;
  name: string;
  category: "frontend" | "backend" | "database" | "other";
}

const TECH_OPTIONS: TechStack[] = [
  // Frontend
  { id: "nextjs", name: "Next.js", category: "frontend" },
  { id: "react", name: "React", category: "frontend" },
  { id: "vue", name: "Vue.js", category: "frontend" },
  { id: "svelte", name: "Svelte", category: "frontend" },
  { id: "angular", name: "Angular", category: "frontend" },
  { id: "astro", name: "Astro", category: "frontend" },
  
  // Backend
  { id: "nodejs", name: "Node.js", category: "backend" },
  { id: "express", name: "Express", category: "backend" },
  { id: "fastify", name: "Fastify", category: "backend" },
  { id: "nestjs", name: "NestJS", category: "backend" },
  { id: "python", name: "Python", category: "backend" },
  { id: "fastapi", name: "FastAPI", category: "backend" },
  { id: "django", name: "Django", category: "backend" },
  { id: "go", name: "Go", category: "backend" },
  { id: "rust", name: "Rust", category: "backend" },
  
  // Database
  { id: "postgresql", name: "PostgreSQL", category: "database" },
  { id: "mysql", name: "MySQL", category: "database" },
  { id: "mongodb", name: "MongoDB", category: "database" },
  { id: "redis", name: "Redis", category: "database" },
  { id: "supabase", name: "Supabase", category: "database" },
  { id: "prisma", name: "Prisma", category: "database" },
  { id: "drizzle", name: "Drizzle", category: "database" },
  
  // Other
  { id: "typescript", name: "TypeScript", category: "other" },
  { id: "tailwind", name: "Tailwind CSS", category: "other" },
  { id: "docker", name: "Docker", category: "other" },
  { id: "graphql", name: "GraphQL", category: "other" },
  { id: "trpc", name: "tRPC", category: "other" },
];

const CATEGORY_LABELS = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  other: "Other",
};

const CATEGORY_COLORS = {
  frontend: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  backend: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  database: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  other: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
};

interface TechStackSelectorProps {
  selected: TechStack[];
  onChange: (selected: TechStack[]) => void;
  maxSelections?: number;
}

export function TechStackSelector({
  selected,
  onChange,
  maxSelections = 5,
}: TechStackSelectorProps) {
  const [open, setOpen] = useState(false);

  const toggleTech = (tech: TechStack) => {
    const isSelected = selected.some((s) => s.id === tech.id);
    if (isSelected) {
      onChange(selected.filter((s) => s.id !== tech.id));
    } else if (selected.length < maxSelections) {
      onChange([...selected, tech]);
    }
  };

  const removeTech = (techId: string) => {
    onChange(selected.filter((s) => s.id !== techId));
  };

  const groupedOptions = TECH_OPTIONS.reduce(
    (acc, tech) => {
      if (!acc[tech.category]) {
        acc[tech.category] = [];
      }
      acc[tech.category].push(tech);
      return acc;
    },
    {} as Record<string, TechStack[]>
  );

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5 min-h-[32px]">
        {selected.length === 0 ? (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            No tech stack selected (optional)
          </span>
        ) : (
          selected.map((tech) => (
            <Badge
              key={tech.id}
              variant="secondary"
              className={cn(
                "cursor-pointer hover:opacity-80 transition-opacity",
                CATEGORY_COLORS[tech.category]
              )}
              onClick={() => removeTech(tech.id)}
            >
              {tech.name}
              <svg
                className="w-3 h-3 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </Badge>
          ))
        )}
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs"
            disabled={selected.length >= maxSelections}
          >
            <svg
              className="w-3.5 h-3.5 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Tech Stack
            {selected.length > 0 && (
              <span className="ml-1 text-gray-500">
                ({selected.length}/{maxSelections})
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search tech stack..." />
            <CommandList>
              <CommandEmpty>No tech stack found.</CommandEmpty>
              {(Object.keys(groupedOptions) as Array<keyof typeof CATEGORY_LABELS>).map(
                (category) => (
                  <CommandGroup key={category} heading={CATEGORY_LABELS[category]}>
                    {groupedOptions[category].map((tech) => {
                      const isSelected = selected.some((s) => s.id === tech.id);
                      return (
                        <CommandItem
                          key={tech.id}
                          value={tech.name}
                          onSelect={() => toggleTech(tech)}
                          className="cursor-pointer"
                        >
                          <div
                            className={cn(
                              "mr-2 flex h-4 w-4 items-center justify-center rounded border",
                              isSelected
                                ? "bg-primary border-primary text-primary-foreground"
                                : "border-gray-300 dark:border-gray-600"
                            )}
                          >
                            {isSelected && (
                              <svg
                                className="w-3 h-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                          {tech.name}
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                )
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function formatTechStackForPrompt(techStack: TechStack[]): string {
  if (techStack.length === 0) return "";
  
  const grouped = techStack.reduce(
    (acc, tech) => {
      if (!acc[tech.category]) {
        acc[tech.category] = [];
      }
      acc[tech.category].push(tech.name);
      return acc;
    },
    {} as Record<string, string[]>
  );

  const parts: string[] = [];
  if (grouped.frontend?.length) {
    parts.push(`Frontend: ${grouped.frontend.join(", ")}`);
  }
  if (grouped.backend?.length) {
    parts.push(`Backend: ${grouped.backend.join(", ")}`);
  }
  if (grouped.database?.length) {
    parts.push(`Database: ${grouped.database.join(", ")}`);
  }
  if (grouped.other?.length) {
    parts.push(`Other: ${grouped.other.join(", ")}`);
  }

  return `\n\nPreferred Tech Stack:\n${parts.join("\n")}`;
}
