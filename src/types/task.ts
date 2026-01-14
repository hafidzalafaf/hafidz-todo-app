export interface Task{
    id?:string;
    title: string;
    developer: string;
    priority: 'Critical' | 'High' | 'Medium' | 'Low' | 'Best Effort';
    status: 'Ready to start' | 'In Progress' | 'Waiting for review' | 'Pending Deploy' | 'Done' | 'Stuck';
    type: "Feature Enhancements" | "Bug" | "Other";
    date?: string;
    'Estimated SP': number;
    'Actual SP': number
}

export interface ApiResponse<T> {
    response: boolean;
    data: T;
}

export interface SortCriterion {
    key: keyof Task;
    direction: "asc" | "desc";
}

export interface SortConfig {
    criteria: SortCriterion[];
}