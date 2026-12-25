import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// List structure
export type TodoList = {
  id: string;
  name: string;
};

// Task structure
export type Task = {
  id: string;
  title: string;
  completed: boolean;
  important: boolean;
  listId: string;
};

// Redux state structure
type TasksState = {
  lists: TodoList[];
  tasks: Task[];
};

// Initial application data
const initialState: TasksState = {
  lists: [
    { id: "1", name: "Today" },
    { id: "2", name: "Yesterday" },
    { id: "3", name: "Hello" },
  ],

  tasks: [
    {
      id: "1",
      title: "9",
      completed: false,
      important: false,
      listId: "3",
    },
    {
      id: "2",
      title: "8",
      completed: false,
      important: false,
      listId: "3",
    },
    {
      id: "3",
      title: "7",
      completed: false,
      important: false,
      listId: "3",
    },
    {
      id: "4",
      title: "Finish homework",
      completed: false,
      important: false,
      listId: "1",
    },
    {
      id: "5",
      title: "Study React Native",
      completed: false,
      important: true,
      listId: "1",
    },
    {
      id: "6",
      title: "Buy groceries",
      completed: false,
      important: false,
      listId: "1",
    },
    {
      id: "7",
      title: "Complete assignment",
      completed: true,
      important: false,
      listId: "2",
    },
    {
      id: "8",
      title: "Review lecture",
      completed: false,
      important: false,
      listId: "2",
    },
  ],
};

// Create Redux slice
const tasksSlice = createSlice({
  name: "tasks",
  initialState,

  reducers: {
    // Add a new list
    addList: (state, action: PayloadAction<TodoList>) => {
      state.lists.push(action.payload);
    },

    // Add a new task
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },

    // Edit an existing task
    updateTask: (
      state,
      action: PayloadAction<{ id: string; title: string }>,
    ) => {
      const task = state.tasks.find((task) => task.id === action.payload.id);

      if (task) {
        task.title = action.payload.title;
      }
    },

    // Delete a task
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },

    // Complete or uncomplete a task
    toggleCompleted: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find((task) => task.id === action.payload);

      if (task) {
        task.completed = !task.completed;
      }
    },

    // Mark or unmark as important
    toggleImportant: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find((task) => task.id === action.payload);

      if (task) {
        task.important = !task.important;
      }
    },
  },
});

// Export actions
export const {
  addList,
  addTask,
  updateTask,
  deleteTask,
  toggleCompleted,
  toggleImportant,
} = tasksSlice.actions;

// Export reducer
export default tasksSlice.reducer;
