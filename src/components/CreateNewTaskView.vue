<template>
  <Teleport to="body">
    <div 
      v-if="modelValue" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" 
      @click.self="close"
    >
      <div class="bg-slate-800 rounded-lg p-6 w-full max-w-md mx-4">
        <h2 class="text-xl font-bold mb-4 text-white">New Task</h2>
        
        <div class="space-y-4">
          <div>
            <input
              v-model="form.title"
              type="text"
              placeholder="Task title"
              class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              @input="validateTitle"
            />
            <p v-if="errors.title" class="text-red-400 text-sm mt-1">{{ errors.title }}</p>
          </div>
          
          <div>
            <input
              v-model="form.developer"
              type="text"
              placeholder="Developer (comma separated)"
              class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              @input="validateDeveloper"
            />
            <p v-if="errors.developer" class="text-red-400 text-sm mt-1">{{ errors.developer }}</p>
          </div>
          
          <select
            v-model="form.status"
            class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option v-for="status in STATUSES" :key="status" :value="status">
              {{ status }}
            </option>
          </select>
          
          <select
            v-model="form.priority"
            class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option v-for="priority in PRIORITIES" :key="priority" :value="priority">
              {{ priority }}
            </option>
          </select>
          
          <select
            v-model="form.type"
            class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option v-for="type in TYPES" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
          
          <div>
            <input
              v-model="form.dateInput"
              type="date"
              class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              @change="validateDate"
            />
            <p v-if="form.dateInput" class="text-gray-400 text-sm mt-1">
              {{ form.date || 'Select a date' }}
            </p>
            <p v-if="errors.date" class="text-red-400 text-sm mt-1">{{ errors.date }}</p>
          </div>
          
          <div>
            <input
              v-model.number="form.estimatedSP"
              type="number"
              placeholder="Estimated SP"
              min="0"
              class="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              @input="validateEstimatedSP"
            />
            <p v-if="errors.estimatedSP" class="text-red-400 text-sm mt-1">{{ errors.estimatedSP }}</p>
          </div>
        </div>
        
        <div class="flex gap-2 mt-6">
          <button
            @click="handleCreate"
            :disabled="!isFormValid"
            :class="[
              'flex-1 py-2 rounded transition-colors font-medium',
              isFormValid 
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer' 
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            ]"
          >
            Create
          </button>
          <button
            @click="close"
            class="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { STATUSES, PRIORITIES, TYPES } from '../constants/variables';
import type { Task } from '../types/task';

interface Props {
  modelValue: boolean;
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void;
  (e: 'create', task: Omit<Task, 'id'>): void;
}

interface TaskForm {
  title: string;
  developer: string;
  status: Task['status'];
  priority: Task['priority'];
  type: Task['type'];
  date: string;
  dateInput: string;
  estimatedSP: number;
}

interface FormErrors {
  title?: string;
  developer?: string;
  date?: string;
  estimatedSP?: string;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const form = ref<TaskForm>({
  title: '',
  developer: '',
  status: 'Ready to start',
  priority: 'Medium',
  type: 'Feature Enhancements',
  date: '',
  dateInput: '',
  estimatedSP: 0
});

const errors = ref<FormErrors>({});

const isFormValid = computed(() => {
  return (
    form.value.title.trim().length > 0 &&
    form.value.estimatedSP >= 0 &&
    (!form.value.dateInput || !errors.value.date) &&
    !errors.value.title &&
    !errors.value.developer &&
    !errors.value.estimatedSP
  );
});

watch(() => props.modelValue, (val) => {
  if (val) {
    form.value = {
      title: '',
      developer: '',
      status: 'Ready to start',
      priority: 'Medium',
      type: 'Feature Enhancements',
      date: '',
      dateInput: '',
      estimatedSP: 0
    };
    errors.value = {};
  }
});

function validateTitle() {
  errors.value.title = undefined;
  if (form.value.title.trim().length === 0) {
    errors.value.title = 'Task title is required';
  } else if (form.value.title.length > 200) {
    errors.value.title = 'Task title must be less than 200 characters';
  }
}

function validateDeveloper() {
  errors.value.developer = undefined;
  if (form.value.developer.trim().length > 0) {
    const developers = form.value.developer
      .split(',')
      .map(d => d.trim())
      .filter(d => d.length > 0);
    
    if (developers.length === 0) {
      errors.value.developer = 'Invalid developer format';
    }
  }
}

function validateDate() {
  errors.value.date = undefined;
  if (form.value.dateInput) {
    const date = new Date(form.value.dateInput);
    if (isNaN(date.getTime())) {
      errors.value.date = 'Invalid date';
      form.value.date = '';
      return;
    }
    
    form.value.date = date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } else {
    form.value.date = '';
  }
}

function validateEstimatedSP() {
  errors.value.estimatedSP = undefined;
  if (form.value.estimatedSP < 0) {
    errors.value.estimatedSP = 'Story Points must be 0 or greater';
  } else if (!Number.isInteger(form.value.estimatedSP)) {
    errors.value.estimatedSP = 'Story Points must be a whole number';
  }
}

function close() {
  emit('update:modelValue', false);
}

function handleCreate() {
  validateTitle();
  validateDeveloper();
  validateDate();
  validateEstimatedSP();

  if (!isFormValid.value) {
    return;
  }

  emit('create', {
    title: form.value.title.trim(),
    developer: form.value.developer
      .split(',')
      .map(d => d.trim())
      .join(', '),
    status: form.value.status,
    priority: form.value.priority,
    type: form.value.type,
    date: form.value.date,
    'Estimated SP': form.value.estimatedSP,
    'Actual SP': 0
  });

  close();
}
</script>