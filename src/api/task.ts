import type { ApiResponse, Task } from "../types/task";
import axios from 'axios'
import { v4 as uuidv4 } from 'uuid'


interface ApiInterface {
    getTasks(): Promise<ApiResponse<Task[]>>,
    updateTask(task:Task) : Promise<ApiResponse<Task>>,
    createTask(task:Omit<Task, 'id'>) : Promise<ApiResponse<Task>>,
}

const API_URL = import.meta.env.VITE_API_URL

export const api: ApiInterface = {
    async getTasks() {
        try {
            const response = await axios.get<ApiResponse<Task[]>>(API_URL);
            const data: ApiResponse<Task[]> = response.data

            // tambahkan id dan date di setiap datanya 
            data.data = data.data.map((task) => (
                {
                ...task,
                id: task.id || uuidv4(),
                date: task.date || new Date().toLocaleString(
                    'en-GB',{
                        day: '2-digit',
                        month: 'short',
                        year:'numeric'
                    }
                ) 
                }
            ))
            return data 
        } catch (error) {   
            console.error('Failed To get Todo List', error)
            throw error
        }
    },
    updateTask(task) {
        // Ini hanya simulasi, karena api nya tidak ada method post
        return new Promise((resolve) => {
            setTimeout(()=>{
                console.log('Api Update: ', task);
                resolve({response: true, data:task})
            }, 400);
        });
    },
    createTask(task) {
        // Ini hanya simulasi, karena api nya tidak ada method put/patch
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Update Task', task);
                const newTask:Task = {
                    ...task,
                    id: uuidv4(),
                }
                resolve({
                    response: true,
                    data: newTask
                });
            }, 400);
        });
    },
    
}