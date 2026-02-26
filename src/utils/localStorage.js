const STORAGE_KEY = 'kanban-tasks';

export const loadTasks = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : getDefaultTasks();
  } catch (error) {
    console.error('Error loading tasks:', error);
    return getDefaultTasks();
  }
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

export const getDefaultTasks = () => ({
  todo: [],
  inProgress: [],
  completed: []
});
