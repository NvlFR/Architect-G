import {
  parseRoadmapItems,
  extractBashScript,
  extractReadmeContent,
  extractProjectName,
} from "@/lib/ai-prompts";

describe("ai-prompts utility functions", () => {
  describe("extractProjectName", () => {
    it("should extract project name from markdown heading", () => {
      const content = "# My Awesome Project\n\nSome content here";
      expect(extractProjectName(content)).toBe("My Awesome Project");
    });

    it("should return 'Untitled Project' when no heading found", () => {
      const content = "Some content without heading";
      expect(extractProjectName(content)).toBe("Untitled Project");
    });

    it("should handle multiple headings and return the first one", () => {
      const content = "# First Project\n\n# Second Project";
      expect(extractProjectName(content)).toBe("First Project");
    });
  });

  describe("parseRoadmapItems", () => {
    it("should parse roadmap items from Development Roadmap section", () => {
      const content = `
# Project

## 5. Development Roadmap
- [ ] Phase 1: Setup Project - Initialize the project structure
- [ ] Phase 2: Build UI - Create user interface
- [ ] Phase 3: API Integration - Connect to backend

## 6. Next Section
`;
      const items = parseRoadmapItems(content);
      
      expect(items).toHaveLength(3);
      expect(items[0]).toEqual({
        phase: "Phase 1",
        task: "Setup Project",
        description: "Initialize the project structure",
        completed: false,
      });
      expect(items[1]).toEqual({
        phase: "Phase 2",
        task: "Build UI",
        description: "Create user interface",
        completed: false,
      });
    });

    it("should return empty array when no roadmap section found", () => {
      const content = "# Project\n\nNo roadmap here";
      const items = parseRoadmapItems(content);
      expect(items).toEqual([]);
    });

    it("should handle items without standard format", () => {
      const content = `
## 5. Development Roadmap
- [ ] Simple task without phase format

## 6. Next
`;
      const items = parseRoadmapItems(content);
      expect(items).toHaveLength(1);
      expect(items[0].task).toBe("Simple task without phase format");
    });
  });

  describe("extractBashScript", () => {
    it("should extract bash script from code block", () => {
      const content = `
# Project

Some text

\`\`\`bash
#!/bin/bash
npm install
npm run dev
\`\`\`

More text
`;
      const script = extractBashScript(content);
      expect(script).toBe("#!/bin/bash\nnpm install\nnpm run dev");
    });

    it("should return null when no bash block found", () => {
      const content = "# Project\n\nNo code block here";
      expect(extractBashScript(content)).toBeNull();
    });

    it("should extract first bash block if multiple exist", () => {
      const content = `
\`\`\`bash
first script
\`\`\`

\`\`\`bash
second script
\`\`\`
`;
      const script = extractBashScript(content);
      expect(script).toBe("first script");
    });
  });

  describe("extractReadmeContent", () => {
    it("should extract README content from markdown code block", () => {
      const content = `
# Project

## 7. README.md Content
\`\`\`markdown
# My Project

This is the readme content.
\`\`\`
`;
      const readme = extractReadmeContent(content);
      expect(readme).toBe("# My Project\n\nThis is the readme content.");
    });

    it("should return null when no README section found", () => {
      const content = "# Project\n\nNo readme section";
      expect(extractReadmeContent(content)).toBeNull();
    });
  });
});
