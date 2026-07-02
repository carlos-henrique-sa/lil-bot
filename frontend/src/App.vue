<template>
  <div class="container">
    <!-- Header Section -->
    <header>
      <div class="header-content">
        <h1>Lil Bot Admin</h1>
        <p class="subtitle">Securely manage your knowledge base</p>
      </div>
      <div class="actions">
        <button 
          class="save-btn" 
          @click="saveChanges" 
          :disabled="isSaving"
        >
          <span v-if="isSaving">Saving...</span>
          <span v-else>Save Changes</span>
        </button>
      </div>
    </header>

    <!-- Main Workspace -->
    <main class="workspace">
      <!-- Editor -->
      <section class="panel editor">
        <div class="panel-header">Markdown Editor</div>
        <textarea 
          v-model="knowledge" 
          placeholder="Start writing your knowledge base..."
          spellcheck="false"
        ></textarea>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { KnowledgeService } from './services/KnowledgeService';

const knowledge = ref('');
const isSaving = ref(false);

/**
 * Load knowledge base on component mount
 */
const loadKnowledge = async () => {
  try {
    knowledge.value = await KnowledgeService.fetchKnowledge();
  } catch (err) {
    console.error('Failed to load knowledge:', err);
  }
};

/**
 * Persist changes to the server
 */
const saveChanges = async () => {
  if (!knowledge.value.trim()) return;
  
  isSaving.value = true;
  try {
    await KnowledgeService.saveKnowledge(knowledge.value);
    alert('Knowledge base successfully updated.');
  } catch (err) {
    alert('Error: Could not save changes.');
  } finally {
    isSaving.value = false;
  }
};

onMounted(loadKnowledge);
</script>

<style scoped>
/* Layout */
.container {
  max-width: 1400px;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem 0;
  }
  
  .actions {
    width: 100%;
  }
  
  .save-btn {
    width: 100%;
  }
  
  .subtitle {
    font-size: 0.9rem;
  }
}

.workspace {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-height: 0;
  padding-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .workspace {
    height: auto;
    overflow: visible;
  }
  
  .panel {
    min-height: 500px;
  }
}

/* Panels */
.panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  overflow: hidden;
}

.panel-header {
  padding: 0.75rem 1.25rem;
  background: rgba(0, 0, 0, 0.2);
  border-bottom: 1px solid var(--border);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  font-weight: 700;
}

/* Editor */
textarea {
  flex: 1;
  background: transparent;
  border: none;
  color: #e2e8f0;
  font-family: 'Fira Code', monospace;
  font-size: 0.95rem;
  padding: 1.25rem;
  resize: none;
  line-height: 1.6;
}

@media (max-width: 768px) {
  textarea {
    font-size: 16px; /* Prevent iOS zoom */
  }
}

textarea:focus {
  outline: none;
}

/* Buttons */
.save-btn {
  min-width: 140px;
}
</style>
