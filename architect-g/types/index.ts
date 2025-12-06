export interface BlueprintSection {
  title: string;
  content: string;
}

export interface Blueprint {
  id: string;
  projectName: string;
  rawContent: string;
  sections: BlueprintSection[];
  bashScript: string | null;
  readmeContent: string | null;
  roadmapItems: RoadmapItem[];
  createdAt: Date;
}

export interface RoadmapItem {
  phase: string;
  task: string;
  description: string;
  completed: boolean;
}

export interface GitHubExportResult {
  repoUrl: string;
  issuesCreated: number;
  issues: { number: number; title: string; url: string }[];
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

export interface ConversationState {
  messages: Message[];
  currentBlueprint: Blueprint | null;
  isGenerating: boolean;
  error: string | null;
}

export interface Conversation {
  id: string;
  title: string;
  blueprint: Blueprint | null;
  createdAt: Date;
  updatedAt: Date;
}
