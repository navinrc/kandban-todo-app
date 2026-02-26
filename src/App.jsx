import { useState, useEffect } from 'react';
import KanbanBoard from './components/KanbanBoard';
import TaskForm from './components/TaskForm';
import SearchFilter from './components/SearchFilter';
import ExportImport from './components/ExportImport';
import { loadTasks, saveTasks } from './utils/localStorage';
import { createTask, filterTasks } from './utils/taskUtils';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(loadTasks());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultColumn, setDefaultColumn] = useState('todo');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterTags, setFilterTags] = useState([]);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Get all unique tags from all tasks
  const getAllTags = () => {
    const allTags = new Set();
    Object.values(tasks).flat().forEach(task => {
      task.tags?.forEach(tag => allTags.add(tag));
    });
    return Array.from(allTags).sort();
  };

  // Apply filters to tasks
  const getFilteredTasks = () => {
    return {
      todo: filterTasks(tasks.todo, searchTerm, filterPriority, filterTags),
      inProgress: filterTasks(tasks.inProgress, searchTerm, filterPriority, filterTags),
      completed: filterTasks(tasks.completed, searchTerm, filterPriority, filterTags)
    };
  };

  const handleAddTask = (columnId) => {
    setDefaultColumn(columnId);
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => ({
        todo: prev.todo.filter(t => t.id !== taskId),
        inProgress: prev.inProgress.filter(t => t.id !== taskId),
        completed: prev.completed.filter(t => t.id !== taskId)
      }));
    }
  };

  const handleTaskSubmit = (taskData, existingTask) => {
    if (existingTask) {
      // Update existing task
      const updatedTask = {
        ...existingTask,
        ...taskData,
        updatedAt: new Date().toISOString()
      };

      setTasks(prev => ({
        todo: prev.todo.map(t => t.id === existingTask.id ? updatedTask : t),
        inProgress: prev.inProgress.map(t => t.id === existingTask.id ? updatedTask : t),
        completed: prev.completed.map(t => t.id === existingTask.id ? updatedTask : t)
      }));
    } else {
      // Create new task
      const newTask = createTask(taskData);
      const column = taskData.column || defaultColumn;

      setTasks(prev => ({
        ...prev,
        [column]: [...prev[column], newTask]
      }));
    }
  };

  const handleTaskMove = (taskId, sourceColumn, destinationColumn) => {
    if (sourceColumn === destinationColumn) {
      return;
    }

    const task = tasks[sourceColumn].find(t => t.id === taskId);
    if (!task) return;

    setTasks(prev => ({
      ...prev,
      [sourceColumn]: prev[sourceColumn].filter(t => t.id !== taskId),
      [destinationColumn]: [...prev[destinationColumn], task]
    }));
  };

  const handleImport = (importedTasks) => {
    if (window.confirm('This will replace all existing tasks. Continue?')) {
      setTasks(importedTasks);
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title">Kanban Board</h1>
            <p className="app-subtitle">Organize your tasks efficiently</p>
          </div>
          <ExportImport tasks={tasks} onImport={handleImport} />
        </div>
      </header>

      <div className="app-body">
        <div className="controls-section">
          <SearchFilter
            onSearchChange={setSearchTerm}
            onPriorityFilter={setFilterPriority}
            onTagsFilter={setFilterTags}
            allTags={getAllTags()}
          />
        </div>

        <KanbanBoard
          tasks={filteredTasks}
          onTaskMove={handleTaskMove}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onAddTask={handleAddTask}
          searchTerm={searchTerm}
          filterPriority={filterPriority}
          filterTags={filterTags}
        />
      </div>

      <TaskForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleTaskSubmit}
        editingTask={editingTask}
        defaultColumn={defaultColumn}
      />
    </div>
  );
}

export default App;
