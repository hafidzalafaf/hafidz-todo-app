<template>
  <div class="px-6 pb-6">
    <div v-if="loading" class="text-center py-8 text-gray-400">
      Loading tasks...
    </div>
    
    <div v-else-if="error" class="text-center py-8 text-red-400">
      Error: {{ error }}
    </div>
    
    <div v-else class="flex gap-4 overflow-x-auto pb-4">
      <div
        v-for="column in tasksByStatus"
        :key="column.status"
        class="flex-shrink-0 w-80"
        @dragover.prevent
        @drop="handleDrop(column.status)"
      >
        <div :class="[STATUS_COLORS[column.status], 'px-4 py-2 rounded-t-lg font-medium flex items-center justify-between text-white']">
          <span>{{ column.status }}</span>
          <span class="bg-white bg-opacity-20 px-2 py-0.5 rounded text-sm">
            {{ column.tasks.length }}
          </span>
        </div>
        
        <div class="bg-slate-800 p-3 rounded-b-lg min-h-[500px] space-y-3">
          <div
            v-for="task in column.tasks"
            :key="task.id"
            draggable="true"
            @dragstart="handleDragStart(task)"
            @dragend="handleDragEnd"
            class="bg-slate-700 rounded-lg p-4 cursor-move hover:bg-slate-650 transition-all space-y-3"
            :class="{ 'opacity-20': draggedTaskId === task.id }"
          >
            <div class="font-medium text-white">{{ task.title }}</div>
            
            <div class="flex items-center gap-2">
              <span :class="[PRIORITY_COLORS[task.priority], 'px-2 py-0.5 rounded text-xs text-white font-medium']">
                {{ task.priority }}
              </span>
              <span class="text-gray-400 text-xs">{{ task['Estimated SP'] }} SP</span>
            </div>
            
            <div>
              <span :class="[TYPE_COLORS[task.type], 'px-2 py-0.5 rounded text-xs text-white inline-block']">
                {{ task.type }}
              </span>
            </div>
            
            <div class="flex items-center gap-2 text-gray-400 text-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span class="text-xs">{{ task.developer }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useTaskStore } from '../stores/task';
import { STATUS_COLORS, PRIORITY_COLORS, TYPE_COLORS } from '../constants/colors';
import type { Task } from '../types/task';

const taskStore = useTaskStore();
const { tasksByStatus, loading, error } = storeToRefs(taskStore);
const { updateTask } = taskStore;

const draggedTaskId = ref<string | null>(null);
const draggedTask = ref<Task | null>(null);
  console.log('draggedTaskId', draggedTaskId)
  console.log('draggedTask', draggedTask)

function handleDragStart(task: Task) {
  draggedTaskId.value = task.id || null;
  draggedTask.value = task;
}

function handleDragEnd() {
  draggedTaskId.value = null;
  draggedTask.value = null;
}

function handleDrop(newStatus: Task['status']) {
  if (draggedTask.value && draggedTask.value.status !== newStatus && draggedTask.value.id) {
    updateTask(draggedTask.value.id, { status: newStatus });
  }
  handleDragEnd();
}
</script>
