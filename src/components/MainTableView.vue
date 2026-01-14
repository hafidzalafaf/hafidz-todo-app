<template>
  <div class="px-6 pb-6">
    <div v-if="loading" class="text-center py-8 text-gray-400">
      Loading tasks...
    </div>
    
    <div v-else-if="error" class="text-center py-8 text-red-400">
      Error: {{ error }}
    </div>
    
    <div v-if="sortConfig.criteria.length > 0" class="mb-4 p-3 bg-slate-700 rounded-lg">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2 text-sm text-gray-300">
          <span class="font-medium">Active Sorts:</span>
          <div class="flex flex-wrap gap-2">
            <div v-for="(criterion, index) in sortConfig.criteria" :key="index" class="flex items-center gap-1 bg-slate-600 px-2 py-1 rounded">
              <span>{{ index + 1 }}. {{ criterion.key }}</span>
              <span class="text-blue-400">{{ criterion.direction === 'asc' ? '↑' : '↓' }}</span>
              <button
                @click="removeSortCriterion(criterion.key)"
                class="ml-1 text-red-400 hover:text-red-300 transition-colors"
                title="Remove this sort"
              >
                x
              </button>
            </div>
          </div>
        </div>
        <button
          @click="clearAllSort"
          class="text-sm px-2 py-1 bg-slate-600 hover:bg-slate-500 text-gray-300 rounded transition-colors"
        >
          Clear All Sorts
        </button>
      </div>
    </div>
    
    <div class="bg-slate-800 rounded-lg overflow-hidden">
      <table class="w-full">
        <thead>
          <tr class="border-b border-slate-700">
            <th class="text-left p-3 text-gray-400 font-normal w-12">
               No
            </th> 
            <th 
              class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('title')"
            >
              Task
              <span v-if="getSortIndex('title') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('title') + 1 }}
              </span>
              <span v-if="getSortIndex('title') !== -1" class="ml-1">
                {{ getSortDirection('title') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('developer')"
            >
              Developer
              <span v-if="getSortIndex('developer') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('developer') + 1 }}
              </span>
              <span v-if="getSortIndex('developer') !== -1" class="ml-1">
                {{ getSortDirection('developer') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('status')"
            >
              Status
              <span v-if="getSortIndex('status') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('status') + 1 }}
              </span>
              <span v-if="getSortIndex('status') !== -1" class="ml-1">
                {{ getSortDirection('status') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('priority')"
            >
              Priority
              <span v-if="getSortIndex('priority') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('priority') + 1 }}
              </span>
              <span v-if="getSortIndex('priority') !== -1" class="ml-1">
                {{ getSortDirection('priority') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('type')"
            >
              Type
              <span v-if="getSortIndex('type') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('type') + 1 }}
              </span>
              <span v-if="getSortIndex('type') !== -1" class="ml-1">
                {{ getSortDirection('type') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('date')"
            >
              Date
              <span v-if="getSortIndex('date') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('date') + 1 }}
              </span>
              <span v-if="getSortIndex('date') !== -1" class="ml-1">
                {{ getSortDirection('date') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('Estimated SP')"
            >
              Estimated SP
              <span v-if="getSortIndex('Estimated SP') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('Estimated SP') + 1 }}
              </span>
              <span v-if="getSortIndex('Estimated SP') !== -1" class="ml-1">
                {{ getSortDirection('Estimated SP') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
            <th class="text-left p-3 text-gray-400 font-normal cursor-pointer hover:text-white transition-colors"
              @click="handleSort('Actual SP')"
            >
              Actual SP
              <span v-if="getSortIndex('Actual SP') !== -1" class="ml-1 inline-flex items-center justify-center w-5 h-5 bg-gray-500 text-white text-xs rounded-full">
                {{ getSortIndex('Actual SP') + 1 }}
              </span>
              <span v-if="getSortIndex('Actual SP') !== -1" class="ml-1">
                {{ getSortDirection('Actual SP') === 'asc' ? '↑' : '↓' }}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="(task, index) in sortedTasks" 
            :key="task.id" 
            class="border-b border-slate-700 hover:bg-slate-750 transition-colors"
          >
            <td class="p-3">
               {{ index + 1 }}
            </td>
            
            <td class="p-3">
              <input
                v-if="editingCell === `${task.id}-title`"
                v-model="localEditValue"
                type="text"
                class="bg-slate-700 px-2 py-1 rounded w-full text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                @blur="handleChangeTask(task)"
                @keyup.enter="handleChangeTask(task)"
              />
              <div
                v-else
                @click="startEdit(`${task.id}-title`, task.title)"
                class="cursor-pointer text-white hover:text-blue-400 transition-colors"
              >
                {{ task.title }}
              </div>
            </td>
            
            <td class="p-3">
              <input
                v-if="editingCell === `${task.id}-developer`"
                v-model="localEditValue"
                type="text"
                placeholder="Developer names (comma-separated)"
                class="bg-slate-700 px-2 py-1 rounded w-full text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                @blur="handleChangeDeveloper(task)"
                @keyup.enter="handleChangeDeveloper(task)"
              />
              <div
                v-else
                @click="startEdit(`${task.id}-developer`, task.developer)"
                class="flex items-center gap-2 text-gray-300 cursor-pointer hover:text-blue-400 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {{ task.developer }}
              </div>
            </td>
            
            <td class="p-3">
              <select
                :value="task.status"
                @change="handleStatusChange(task, $event)"
                :class="[STATUS_COLORS[task.status], 'px-3 py-1 rounded text-sm text-white font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500']"
              >
                <option v-for="status in STATUSES" :key="status" :value="status">
                  {{ status }}
                </option>
              </select>
            </td>
            
            <td class="p-3">
              <select
                :value="task.priority"
                @change="handlePriorityChange(task, $event)"
                :class="[PRIORITY_COLORS[task.priority], 'px-3 py-1 rounded text-sm text-white font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500']"
              >
                <option v-for="priority in PRIORITIES" :key="priority" :value="priority">
                  {{ priority }}
                </option>
              </select>
            </td>
            
            <td class="p-3">
              <select
                :value="task.type"
                @change="handleTypeChange(task, $event)"
                :class="[TYPE_COLORS[task.type], 'px-3 py-1 rounded text-sm text-white font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500']"
              >
                <option v-for="type in TYPES" :key="type" :value="type">
                  {{ type }}
                </option>
              </select>
            </td>
            
            <td class="p-3 text-gray-400">
              <input
                v-if="editingCell === `${task.id}-date`"
                v-model="localEditValue"
                type="date"
                class="bg-slate-700 px-2 py-1 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                @blur="handleChangeDate(task)"
                @keyup.enter="handleChangeDate(task)"
                autofocus
              />
              <div
                v-else
                @click="startEdit(`${task.id}-date`, '')"
                class="cursor-pointer hover:text-blue-400 transition-colors"
              >
                {{ task.date || '-' }}
              </div>
            </td>
            
            <td class="p-3 text-white">
              <input
                v-if="editingCell === `${task.id}-estimatedSP`"
                v-model.number="localEditValue"
                type="number"
                min="0"
                class="bg-slate-700 px-2 py-1 rounded w-16 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                @blur="handleChangeEstimatedSP(task)"
                @keyup.enter="handleChangeEstimatedSP(task)"
              />
              <div
                v-else
                @click="startEdit(`${task.id}-estimatedSP`, String(task['Estimated SP']))"
                class="cursor-pointer hover:text-blue-400 transition-colors text-center"
              >
                {{ task['Estimated SP'] }} SP
              </div>
            </td>
            
            <td class="p-3 text-white">
              <input
                v-if="editingCell === `${task.id}-actualSP`"
                v-model.number="localEditValue"
                type="number"
                min="0"
                class="bg-slate-700 px-2 py-1 rounded w-16 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                @blur="handleChangeActualSP(task)"
                @keyup.enter="handleChangeActualSP(task)"
              />
              <div
                v-else
                @click="startEdit(`${task.id}-actualSP`, String(task['Actual SP']))"
                class="cursor-pointer hover:text-blue-400 transition-colors text-center"
              >
                {{ task['Actual SP'] }} SP
              </div>
            </td>
          </tr>
        </tbody>
        <tfoot v-if="!loading && !error && sortedTasks.length > 0">
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td>
                    <div class="flex h-8 rounded overflow-hidden px-3 my-2">
                        <div
                            v-for="(count, status) in labelStatus.status"
                            :key="status"
                            :class="[STATUS_COLORS[status as Task['status']], 'flex items-center justify-center text-[10px] text-white font-medium']"
                            :style="{ width: `${(count / sortedTasks.length) * 100}%` }"
                        >
                            {{ count }}
                        </div>
                    </div>
                </td>
                <td>
                    <div class="flex h-8 rounded overflow-hidden px-3 my-2">
                        <div
                            v-for="(count, priority) in labelStatus.priority"
                            :key="priority"
                            :class="[PRIORITY_COLORS[priority as Task['priority']], 'flex items-center justify-center text-[10px] text-white font-medium']"
                            :style="{ width: `${(count / sortedTasks.length) * 100}%` }"
                        >
                            {{ count }}
                        </div>
                    </div>
                </td>
                <td>
                    <div class="flex h-8 rounded overflow-hidden px-3 my-2">
                        <div
                            v-for="(count, type) in labelStatus.type"
                            :key="type"
                            :class="[TYPE_COLORS[type as Task['type']], 'flex items-center justify-center text-[10px] text-white font-medium']"
                            :style="{ width: `${(count / sortedTasks.length) * 100}%` }"
                        >
                            {{ count }}
                        </div>
                    </div>
                </td>
                <td></td>
                <td>
                    <div class="flex justify-center flex-col items-center">
                        <p class="text-white text-base">{{ totalEstimatedSP }} SP</p>
                        <p class="text-slate-500 text-sm">Sum</p>
                    </div>
                </td>
                <td>
                    <div class="flex justify-center flex-col items-center">
                        <p class="text-white text-base">{{ totalActualSP }} SP</p>
                        <p class="text-slate-500 text-sm">Sum</p>
                    </div>
                </td>
            </tr>
        </tfoot>
         
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useTaskStore } from '../stores/task';
import { STATUS_COLORS, PRIORITY_COLORS, TYPE_COLORS } from '../constants/colors';
import { STATUSES, PRIORITIES, TYPES } from '../constants/variables';
import type { Task } from '../types/task';

const taskStore = useTaskStore();
const { sortedTasks, sortConfig, labelStatus, loading, error } = storeToRefs(taskStore);
const { updateTask, setSort, removeSortCriterion, clearAllSort } = taskStore;

const totalEstimatedSP = computed(() => {
    return sortedTasks.value.reduce(
        (total, task) => total + Number(task['Estimated SP'] ?? 0),
            0
        );
})

const totalActualSP = computed(() => {
    return sortedTasks.value.reduce(
        (total, task) => total + Number(task['Actual SP'] ?? 0),
            0
        );
})

const editingCell = ref<string | null>(null);
const localEditValue = ref<string>('');

function getSortIndex(key: keyof Task): number {
  return sortConfig.value.criteria.findIndex(c => c.key === key)
}

function getSortDirection(key: keyof Task): 'asc' | 'desc' {
  const criterion = sortConfig.value.criteria.find(c => c.key === key)
  return criterion?.direction ?? 'asc'
}

function handleSort(key: keyof Task) {
  setSort(key);
}

function startEdit(cellId: string, currentValue: string) {
  editingCell.value = cellId;
  localEditValue.value = currentValue;
}

function handleChangeTask(task: Task) {
  if (editingCell.value && task.id) {
    updateTask(task.id, { title: localEditValue.value });
    editingCell.value = null;
    localEditValue.value = '';
  }
}

function handleChangeDeveloper(task: Task) {
  if (editingCell.value && task.id) {
    const normalizedDeveloper = localEditValue.value
      .split(',')
      .map(dev => dev.trim())
      .filter(dev => dev.length > 0)
      .join(', ');
    
    if (normalizedDeveloper) {
      updateTask(task.id, { developer: normalizedDeveloper });
    }
    editingCell.value = null;
    localEditValue.value = '';
  }
}

function handleChangeDate(task: Task) {
  if (editingCell.value && task.id) {
    const formattedDate = formatDate(localEditValue.value);
    if (formattedDate) {
      updateTask(task.id, { date: formattedDate });
    }
    editingCell.value = null;
    localEditValue.value = '';
  }
}

function handleChangeEstimatedSP(task: Task) {
  if (editingCell.value && task.id) {
    const value = parseInt(localEditValue.value, 10);
    if (!isNaN(value) && value >= 0) {
      updateTask(task.id, { 'Estimated SP': value });
    }
    editingCell.value = null;
    localEditValue.value = '';
  }
}

function handleChangeActualSP(task: Task) {
  if (editingCell.value && task.id) {
    const value = parseInt(localEditValue.value, 10);
    if (!isNaN(value) && value >= 0) {
      updateTask(task.id, { 'Actual SP': value });
    }
    editingCell.value = null;
    localEditValue.value = '';
  }
}

function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

function handleStatusChange(task: Task, event: Event) {
  const target = event.target as HTMLSelectElement;
  const newStatus = target.value as Task['status'];
  if (task.id) {
    updateTask(task.id, { status: newStatus });
  }
}

function handlePriorityChange(task: Task, event: Event) {
  const target = event.target as HTMLSelectElement;
  const newPriority = target.value as Task['priority'];
  if (task.id) {
    updateTask(task.id, { priority: newPriority });
  }
}

function handleTypeChange(task: Task, event: Event) {
  const target = event.target as HTMLSelectElement;
  const newType = target.value as Task['type'];
  if (task.id) {
    updateTask(task.id, { type: newType });
  }
}
</script>