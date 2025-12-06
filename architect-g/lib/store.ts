import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Blueprint, Conversation } from "@/types";
import {
  parseRoadmapItems,
  extractBashScript,
  extractReadmeContent,
  extractProjectName,
} from "./ai-prompts";

interface BlueprintStore {
  conversations: Conversation[];
  currentConversationId: string | null;
  currentBlueprint: Blueprint | null;
  isGenerating: boolean;
  error: string | null;
  sidebarOpen: boolean;

  // Conversation management
  createConversation: (title?: string) => string;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  updateConversationTitle: (id: string, title: string) => void;
  
  // Blueprint management
  setCurrentBlueprint: (content: string) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setError: (error: string | null) => void;
  setSidebarOpen: (open: boolean) => void;
  reset: () => void;
}

export const useBlueprintStore = create<BlueprintStore>()(
  persist(
    (set, get) => ({
      conversations: [],
      currentConversationId: null,
      currentBlueprint: null,
      isGenerating: false,
      error: null,
      sidebarOpen: true,

      createConversation: (title?: string) => {
        const id = crypto.randomUUID();
        const now = new Date();
        const newConversation: Conversation = {
          id,
          title: title || "New Blueprint",
          blueprint: null,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          conversations: [newConversation, ...state.conversations],
          currentConversationId: id,
          currentBlueprint: null,
        }));
        return id;
      },

      selectConversation: (id: string) => {
        const conversation = get().conversations.find((c) => c.id === id);
        if (conversation) {
          set({
            currentConversationId: id,
            currentBlueprint: conversation.blueprint,
          });
        }
      },

      deleteConversation: (id: string) => {
        set((state) => {
          const filtered = state.conversations.filter((c) => c.id !== id);
          const isCurrentDeleted = state.currentConversationId === id;
          return {
            conversations: filtered,
            currentConversationId: isCurrentDeleted
              ? filtered[0]?.id || null
              : state.currentConversationId,
            currentBlueprint: isCurrentDeleted
              ? filtered[0]?.blueprint || null
              : state.currentBlueprint,
          };
        });
      },

      updateConversationTitle: (id: string, title: string) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === id ? { ...c, title, updatedAt: new Date() } : c
          ),
        }));
      },

      setCurrentBlueprint: (content: string) => {
        const blueprint: Blueprint = {
          id: crypto.randomUUID(),
          projectName: extractProjectName(content),
          rawContent: content,
          sections: [],
          bashScript: extractBashScript(content),
          readmeContent: extractReadmeContent(content),
          roadmapItems: parseRoadmapItems(content),
          createdAt: new Date(),
        };

        set((state) => {
          const currentId = state.currentConversationId;
          if (!currentId) return { currentBlueprint: blueprint };

          return {
            currentBlueprint: blueprint,
            conversations: state.conversations.map((c) =>
              c.id === currentId
                ? {
                    ...c,
                    blueprint,
                    title: blueprint.projectName || c.title,
                    updatedAt: new Date(),
                  }
                : c
            ),
          };
        });
      },

      setIsGenerating: (isGenerating) => set({ isGenerating }),

      setError: (error) => set({ error }),

      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      reset: () =>
        set({
          currentConversationId: null,
          currentBlueprint: null,
          isGenerating: false,
          error: null,
        }),
    }),
    {
      name: "architect-g-storage",
      partialize: (state) => ({
        conversations: state.conversations,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
);
