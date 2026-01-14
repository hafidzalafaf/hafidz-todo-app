import { defineStore } from "pinia";
import {computed, ref} from 'vue'
import type { SortConfig, Task } from '../types/task'
import { api } from '../api/task';

export const useTaskStore = defineStore('task', () => {
    const tasks = ref<Task[]>([])
    const loading = ref<boolean>(false)
    const error = ref<string|null>(null)
    const searchQuery = ref<string>('')
    const selectedDeveloper = ref<string>('')
    const sortConfig = ref<SortConfig>({criteria: []})

    const developers = computed<string[]>(() => {
        const developerGroup = new Set<string>();
        tasks.value.forEach(task => {  
            task.developer.split(',').forEach((item) => developerGroup.add(item.trim()))  
        });
        return Array.from(developerGroup).sort() 
    })

    const filteredTasks = computed<Task[]>(() => {
        const filteredResult = tasks.value.filter((task) => {
            const matchKeyword = task.title.toLowerCase().includes(searchQuery.value.toLowerCase())  
            const matchDeveloper = !selectedDeveloper.value || task.developer.toLowerCase().includes(selectedDeveloper.value.toLowerCase()) 
            return matchKeyword && matchDeveloper 
        })
        return filteredResult
    })

    const sortedTasks = computed<Task[]>(() => {
        if (sortConfig.value.criteria.length === 0) return filteredTasks.value

        const sortResult = [...filteredTasks.value].sort((a, b) => {
            for (const criterion of sortConfig.value.criteria) {
                const aVal = a[criterion.key]
                const bVal = b[criterion.key]

                if (aVal === undefined || bVal === undefined) continue

                let comparison = 0
                if (aVal < bVal) {
                    comparison = -1
                } else if (aVal > bVal) {
                    comparison = 1
                }

                if (comparison !== 0) {
                    return criterion.direction === 'asc' ? comparison : -comparison
                }
            }
            return 0
        })

        return sortResult
    })

    // KANBAN
    const tasksByStatus = computed(() => {
        const listStatus: Task['status'][] = [
            "Ready to start",
            "In Progress",
            "Waiting for review",
            "Pending Deploy",
            'Done',
            "Stuck",
        ]

        const taskStatusResult = listStatus.map((status) => ({
            status,
            tasks: sortedTasks.value.filter((task) => task.status === status)
        }))

        return taskStatusResult
    })

    const getStatsByField = (field: keyof Task): Record<string, number> => {
        const counts: Record<string, number> = {};
        sortedTasks.value.forEach(task => {
            const value = String(task[field])
            counts[value] = (counts[value] || 0) + 1
        })

        return counts;
    }

    const labelStatus = computed(()=> ({
        status: getStatsByField('status'),
        priority: getStatsByField('priority'),
        type: getStatsByField('type'),
    }))


    // ACTIONS
  async function loadTasks(): Promise<void> {
    loading.value = true;
    error.value = null;
    try {
      const result = await api.getTasks();
      tasks.value = result.data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load tasks';
      console.error('Failed to load tasks:', err);
    } finally {
      loading.value = false;
    }
  }

  async function updateTask(taskId: string, updates: Partial<Task>): Promise<void> {
    const taskIndex = tasks.value.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const filteredUpdates = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
    const updatedTask = { ...tasks.value[taskIndex], ...filteredUpdates } as Task;
    tasks.value[taskIndex] = updatedTask;

    try {
      await api.updateTask(updatedTask);
    } catch (err) {
      console.error('Failed to update task:', err);
      await loadTasks(); 
    }
  }

  async function createTask(newTask: Omit<Task, 'id'>): Promise<void> {
    try {
      const result = await api.createTask(newTask);
      tasks.value.unshift(result.data); 
    } catch (err) {
      console.error('Failed to create task:', err);
      error.value = err instanceof Error ? err.message : 'Failed to create task';
    }
  }

  function setSearch(query: string): void {
    searchQuery.value = query;
  }

  function setDeveloperFilter(developer: string): void {
    selectedDeveloper.value = developer;
  }

  function setSort(key: keyof Task): void {
    const existingIndex = sortConfig.value.criteria.findIndex(c => c.key === key)

    if (existingIndex > -1) {
      sortConfig.value.criteria[existingIndex]!.direction = 
        sortConfig.value.criteria[existingIndex]!.direction === 'asc' ? 'desc' : 'asc'
    } else {
      sortConfig.value.criteria.push({ key, direction: 'asc' })
    }
  }

  function removeSortCriterion(key: keyof Task): void {
    sortConfig.value.criteria = sortConfig.value.criteria.filter(c => c.key !== key)
  }

  function clearAllSort(): void {
    sortConfig.value.criteria = []
  }

  return {
    tasks,
    loading,
    error,
    searchQuery,
    selectedDeveloper,
    sortConfig,
    
    developers,
    filteredTasks,
    sortedTasks,
    tasksByStatus,
    labelStatus,
    
    loadTasks,
    updateTask,
    createTask, 
    setSearch,
    setDeveloperFilter,
    setSort,
    removeSortCriterion,
    clearAllSort
  };

})