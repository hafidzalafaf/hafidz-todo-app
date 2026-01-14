<template>
  <div class="min-h-screen bg-slate-900 text-white">
    <div class="border-b border-slate-700 px-6 py-4">
      <div class="flex items-center gap-6">
        <button
          @click="currentView = 'table'"
          :class="[
            'px-4 py-2 transition-colors',
            currentView === 'table' 
              ? 'text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-white'
          ]"
        >
          Main Table
        </button>
        <button
          @click="currentView = 'kanban'"
          :class="[
            'px-4 py-2 transition-colors',
            currentView === 'kanban' 
              ? 'text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-white'
          ]"
        >
          Kanban
        </button>
      </div>
    </div>

    <div class="px-6 py-4 flex items-center gap-4 flex-wrap">
      <button
        @click="showModal = true"
        class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded flex items-center gap-2 transition-colors"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        New task
      </button>

      <div class="relative">
        <svg class="absolute left-3 top-2.5 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search"
          :value="searchQuery"
          @input="setSearch(($event.target as HTMLInputElement).value)"
          class="bg-slate-800 border border-slate-700 rounded pl-10 pr-4 py-2 w-64 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <select
        :value="selectedDeveloper"
        @change="setDeveloperFilter(($event.target as HTMLSelectElement).value)"
        class="bg-slate-800 border border-slate-700 rounded px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Developers</option>
        <option v-for="dev in developers" :key="dev" :value="dev">
          {{ dev }}
        </option>
      </select>

      <button 
      @click="setSort('title')"
      class="bg-slate-800 border border-slate-700 rounded px-4 py-2 flex items-center gap-2 text-white hover:bg-slate-700 transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
        Sort By Task
      </button>
    </div>

    <MainTableView v-if="currentView === 'table'" />
    <KanbanView v-else-if="currentView === 'kanban'" />

    <CreateNewTaskView
      v-model="showModal"
      @create="handleCreateTask"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useTaskStore } from './stores/task';
import MainTableView from './components/MainTableView.vue';
import KanbanView from './components/KanbanView.vue';
import CreateNewTaskView from './components/CreateNewTaskView.vue';
import type { Task } from './types/task';

const taskStore = useTaskStore();
const { searchQuery, selectedDeveloper, developers } = storeToRefs(taskStore);
const { loadTasks, createTask, setSearch, setDeveloperFilter, setSort } = taskStore;

const currentView = ref<'table' | 'kanban'>('table');
const showModal = ref(false);

onMounted(() => {
  loadTasks();
});

function handleCreateTask(task: Omit<Task, 'id'>) {
  createTask(task);
}
</script>