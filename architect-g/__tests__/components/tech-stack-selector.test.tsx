import { render, screen, fireEvent } from "@testing-library/react";
import {
  TechStackSelector,
  formatTechStackForPrompt,
  TechStack,
} from "@/components/tech-stack-selector";

describe("TechStackSelector", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it("should render with no selections", () => {
    render(
      <TechStackSelector selected={[]} onChange={mockOnChange} />
    );

    expect(screen.getByText(/No tech stack selected/i)).toBeInTheDocument();
    expect(screen.getByText(/Add Tech Stack/i)).toBeInTheDocument();
  });

  it("should display selected tech as badges", () => {
    const selected: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
      { id: "postgresql", name: "PostgreSQL", category: "database" },
    ];

    render(
      <TechStackSelector selected={selected} onChange={mockOnChange} />
    );

    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
  });

  it("should call onChange when badge is clicked (remove)", () => {
    const selected: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
    ];

    render(
      <TechStackSelector selected={selected} onChange={mockOnChange} />
    );

    fireEvent.click(screen.getByText("Next.js"));
    
    expect(mockOnChange).toHaveBeenCalledWith([]);
  });

  it("should show selection count", () => {
    const selected: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
      { id: "react", name: "React", category: "frontend" },
    ];

    render(
      <TechStackSelector selected={selected} onChange={mockOnChange} maxSelections={5} />
    );

    expect(screen.getByText("(2/5)")).toBeInTheDocument();
  });

  it("should disable add button when max selections reached", () => {
    const selected: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
      { id: "react", name: "React", category: "frontend" },
    ];

    render(
      <TechStackSelector selected={selected} onChange={mockOnChange} maxSelections={2} />
    );

    const addButton = screen.getByRole("button", { name: /Add Tech Stack/i });
    expect(addButton).toBeDisabled();
  });
});

describe("formatTechStackForPrompt", () => {
  it("should return empty string for empty selection", () => {
    expect(formatTechStackForPrompt([])).toBe("");
  });

  it("should format single category", () => {
    const techStack: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
      { id: "react", name: "React", category: "frontend" },
    ];

    const result = formatTechStackForPrompt(techStack);
    expect(result).toContain("Frontend: Next.js, React");
  });

  it("should format multiple categories", () => {
    const techStack: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
      { id: "nodejs", name: "Node.js", category: "backend" },
      { id: "postgresql", name: "PostgreSQL", category: "database" },
    ];

    const result = formatTechStackForPrompt(techStack);
    expect(result).toContain("Frontend: Next.js");
    expect(result).toContain("Backend: Node.js");
    expect(result).toContain("Database: PostgreSQL");
  });

  it("should include 'Preferred Tech Stack' header", () => {
    const techStack: TechStack[] = [
      { id: "nextjs", name: "Next.js", category: "frontend" },
    ];

    const result = formatTechStackForPrompt(techStack);
    expect(result).toContain("Preferred Tech Stack:");
  });
});
