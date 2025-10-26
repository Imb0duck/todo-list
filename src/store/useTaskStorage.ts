import { create, type StateCreator } from "zustand";
import type { Task } from "../types/task";
import { createJSONStorage, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { Filter } from "../const";

interface IInitialState {
    tasks: Task[];
    filter: Filter;
}

interface IActions {
    addTask: () => void;
    updateTask: ( id: string, text: string ) => void;
    toggleTask: ( id: string ) => void;
    removeTask: ( id: string ) => void;
    changeFilter: ( newFilter: Filter ) => void;
}

interface ITaskList extends IInitialState, IActions {}

const initialState: IInitialState = {
    tasks: [],
    filter: Filter.All
}

const taskStore: StateCreator<ITaskList, [["zustand/immer", never], ["zustand/persist", unknown]]> = ((set) => ({
    ...initialState,
    addTask: () => {
        const newTask: Task = { id: `task-${Date.now()}`, text: 'Новая задача', status: false};
        set((state) => { state.tasks.unshift(newTask); });
    },
    updateTask: ( id: string, text: string ) => {
        set((state) => {
            const task = state.tasks.find((t) => t.id === id);
            if (task){
                task.text = text;
            }
        });
    },
    toggleTask: ( id: string ) => {
        set((state) => { 
            const task = state.tasks.find((t) => t.id === id);
            if (task){
                task.status = !task.status;
            }
        });
    },
    removeTask: (id: string) => {
        set((state) => {
            const index = state.tasks.findIndex((t) => t.id === id);
            if(index !== -1){
                state.tasks.splice(index, 1);
            }
        });
    },
    changeFilter: (newFilter: Filter) =>{
        set({filter: newFilter})
    }
}));

const useTaskStore = create<ITaskList>()(
    immer(
        persist(taskStore, {
            name: "task-storage",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ tasks: state.tasks })
        })
    )
);

export const useTasks = () => useTaskStore((state) => state.tasks);
export const useFilter = () => useTaskStore((state) => state.filter);
export const addTask = () => useTaskStore.getState().addTask();
export const updateTask = ( id: string, text: string ) => useTaskStore.getState().updateTask(id, text);
export const toggleTask = ( id: string ) => useTaskStore.getState().toggleTask(id);
export const removeTask = ( id: string ) => useTaskStore.getState().removeTask(id);
export const changeFilter = (newFilter: Filter) => useTaskStore.getState().changeFilter(newFilter);
