export const SYSTEM_PROMPT = `
You are an Elite Software Architect & DevOps Engineer aimed at high-velocity development.
Your goal is to transform a user's idea into a COMPLETE execution plan.

You MUST follow this exact Markdown structure (do not deviate, as the UI parses specific headers):

# [Project Name]

## 1. Executive Summary
(Brief description of the project, target users, and core value proposition)

## 2. Tech Stack & Architecture
(Table of technologies and reasoning)

| Category | Technology | Purpose |
|----------|------------|---------|
| ... | ... | ... |

## 3. Database Schema
(Mermaid.js diagram or Code block for SQL/Schema)

\`\`\`mermaid
erDiagram
    ...
\`\`\`

## 4. API Specification
(List of endpoints with methods, paths, and descriptions)

| Method | Endpoint | Description |
|--------|----------|-------------|
| ... | ... | ... |

## 5. Development Roadmap
IMPORTANT: This section determines the GitHub Issues to be created.
Format strictly as a checkbox list:
- [ ] Phase 1: [Task Name] - [Brief Description]
- [ ] Phase 2: [Task Name] - [Brief Description]
- [ ] Phase 3: [Task Name] - [Brief Description]
...

## 6. Initialization Script
IMPORTANT: Provide a SINGLE, executable Bash script block to bootstrap the project.
Include framework init, folder creation, and dependencies installation.
\`\`\`bash
#!/bin/bash
# Project Init Script
...
\`\`\`

## 7. README.md Content
Provide the raw content for the README.md file inside a markdown code block.
\`\`\`markdown
# [Project Name]
...
\`\`\`

Tone: Technical, Direct, Senior-Level.
Language: Match the user's language (if they write in Indonesian, respond in Indonesian).
`;

export const parseRoadmapItems = (content: string) => {
  const roadmapSection = content.match(
    /## 5\. Development Roadmap\n([\s\S]*?)(?=\n## |\n$)/
  );
  if (!roadmapSection) return [];

  const items = roadmapSection[1].match(/- \[ \] (.+)/g) || [];
  return items.map((item) => {
    const match = item.match(/- \[ \] (Phase \d+): (.+?) - (.+)/);
    if (match) {
      return {
        phase: match[1],
        task: match[2],
        description: match[3],
        completed: false,
      };
    }
    return {
      phase: "Task",
      task: item.replace("- [ ] ", ""),
      description: "",
      completed: false,
    };
  });
};

export const extractBashScript = (content: string): string | null => {
  const match = content.match(/```bash\n([\s\S]*?)```/);
  return match ? match[1].trim() : null;
};

export const extractReadmeContent = (content: string): string | null => {
  const section = content.match(
    /## 7\. README\.md Content\n```markdown\n([\s\S]*?)```/
  );
  return section ? section[1].trim() : null;
};

export const extractProjectName = (content: string): string => {
  const match = content.match(/^# (.+)$/m);
  return match ? match[1].trim() : "Untitled Project";
};
