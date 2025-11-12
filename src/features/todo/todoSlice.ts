import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ToDo {
    id: number;
    text: string;
    completed: boolean;
}

interface ToDoState {
    list: ToDo[];
    done: ToDo[];
}

const initialState: ToDoState = {
    list: JSON.parse(localStorage.getItem("task") || '[]'),
    done: JSON.parse(localStorage.getItem("completed") || '[]'),
}

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<string>) => {
            const newToDo: ToDo = {
                id: Date.now(),
                text: action.payload,
                completed: false,
            };

            state.list.push(newToDo);
            localStorage.setItem("task", JSON.stringify(state.list));
        },

        toggleTodo: (state, action: PayloadAction<number>) => {
            const todo = state.list.find((t) => t.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            };
        },

        deleteTodo: (state, action: PayloadAction<number>) => {
            state.list = state.list.filter((t) => t.id !== action.payload);
            localStorage.setItem('task', JSON.stringify(state.list));
        },

        completedTodo: (state, action: PayloadAction<number>) => {
            const todo = state.list.find((t) => t.id === action.payload);
            if(todo){
                state.done.push(todo);
                localStorage.setItem('completed', JSON.stringify(state.done));
            }
        },

        deleteCompletedTodo: (state, action: PayloadAction<number>) => {
            state.done = state.done.filter((t) => t.id !== action.payload);
            localStorage.setItem("completed", JSON.stringify(state.done));
        },
    },
});

export const { addTodo, toggleTodo, deleteTodo, completedTodo, deleteCompletedTodo} = todoSlice.actions;
export default todoSlice.reducer;