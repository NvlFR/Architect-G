import { useBlueprintStore } from "@/lib/store";

// Reset store before each test
beforeEach(() => {
  useBlueprintStore.setState({
    conversations: [],
    currentConversationId: null,
    currentBlueprint: null,
    isGenerating: false,
    error: null,
    sidebarOpen: true,
  });
});

describe("BlueprintStore", () => {
  describe("createConversation", () => {
    it("should create a new conversation with default title", () => {
      const store = useBlueprintStore.getState();
      const id = store.createConversation();

      const state = useBlueprintStore.getState();
      expect(state.conversations).toHaveLength(1);
      expect(state.conversations[0].title).toBe("New Blueprint");
      expect(state.currentConversationId).toBe(id);
    });

    it("should create a new conversation with custom title", () => {
      const store = useBlueprintStore.getState();
      store.createConversation("My Custom Project");

      const state = useBlueprintStore.getState();
      expect(state.conversations[0].title).toBe("My Custom Project");
    });

    it("should add new conversations to the beginning of the list", () => {
      const store = useBlueprintStore.getState();
      store.createConversation("First");
      store.createConversation("Second");

      const state = useBlueprintStore.getState();
      expect(state.conversations[0].title).toBe("Second");
      expect(state.conversations[1].title).toBe("First");
    });
  });

  describe("selectConversation", () => {
    it("should select an existing conversation", () => {
      const store = useBlueprintStore.getState();
      const id1 = store.createConversation("First");
      const id2 = store.createConversation("Second");

      store.selectConversation(id1);
      
      const state = useBlueprintStore.getState();
      expect(state.currentConversationId).toBe(id1);
    });

    it("should not change state when selecting non-existent conversation", () => {
      const store = useBlueprintStore.getState();
      const id = store.createConversation("First");
      
      store.selectConversation("non-existent-id");
      
      const state = useBlueprintStore.getState();
      expect(state.currentConversationId).toBe(id);
    });
  });

  describe("deleteConversation", () => {
    it("should delete a conversation", () => {
      const store = useBlueprintStore.getState();
      const id1 = store.createConversation("First");
      store.createConversation("Second");

      store.deleteConversation(id1);
      
      const state = useBlueprintStore.getState();
      expect(state.conversations).toHaveLength(1);
      expect(state.conversations[0].title).toBe("Second");
    });

    it("should select next conversation when current is deleted", () => {
      const store = useBlueprintStore.getState();
      store.createConversation("First");
      const id2 = store.createConversation("Second");

      // id2 is current (most recent)
      store.deleteConversation(id2);
      
      const state = useBlueprintStore.getState();
      expect(state.conversations).toHaveLength(1);
      expect(state.currentConversationId).toBe(state.conversations[0].id);
    });
  });

  describe("updateConversationTitle", () => {
    it("should update conversation title", () => {
      const store = useBlueprintStore.getState();
      const id = store.createConversation("Original Title");

      store.updateConversationTitle(id, "Updated Title");
      
      const state = useBlueprintStore.getState();
      expect(state.conversations[0].title).toBe("Updated Title");
    });
  });

  describe("setCurrentBlueprint", () => {
    it("should parse and set blueprint from content", () => {
      const store = useBlueprintStore.getState();
      store.createConversation("Test Project");

      const content = `
# My Test Project

## 5. Development Roadmap
- [ ] Phase 1: Setup - Initialize project

## 6. Initialization Script
\`\`\`bash
npm init -y
\`\`\`

## 7. README.md Content
\`\`\`markdown
# Test README
\`\`\`
`;
      
      store.setCurrentBlueprint(content);
      
      const state = useBlueprintStore.getState();
      expect(state.currentBlueprint).not.toBeNull();
      expect(state.currentBlueprint?.projectName).toBe("My Test Project");
      expect(state.currentBlueprint?.bashScript).toBe("npm init -y");
      expect(state.currentBlueprint?.readmeContent).toBe("# Test README");
      expect(state.currentBlueprint?.roadmapItems).toHaveLength(1);
    });

    it("should update conversation title with project name", () => {
      const store = useBlueprintStore.getState();
      store.createConversation("Original");

      store.setCurrentBlueprint("# New Project Name\n\nContent");
      
      const state = useBlueprintStore.getState();
      expect(state.conversations[0].title).toBe("New Project Name");
    });
  });

  describe("setSidebarOpen", () => {
    it("should toggle sidebar state", () => {
      const store = useBlueprintStore.getState();
      expect(store.sidebarOpen).toBe(true);

      store.setSidebarOpen(false);
      expect(useBlueprintStore.getState().sidebarOpen).toBe(false);

      store.setSidebarOpen(true);
      expect(useBlueprintStore.getState().sidebarOpen).toBe(true);
    });
  });

  describe("reset", () => {
    it("should reset current state but keep conversations", () => {
      const store = useBlueprintStore.getState();
      store.createConversation("Test");
      store.setIsGenerating(true);
      store.setError("Some error");

      store.reset();
      
      const state = useBlueprintStore.getState();
      expect(state.conversations).toHaveLength(1); // Conversations preserved
      expect(state.currentConversationId).toBeNull();
      expect(state.currentBlueprint).toBeNull();
      expect(state.isGenerating).toBe(false);
      expect(state.error).toBeNull();
    });
  });
});
