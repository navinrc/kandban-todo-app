export const PRIORITY_ORDER = {
  critical: 1,
  high: 2,
  low: 3
};

export const sortTasksByPriority = (tasks) => {
  return [...tasks].sort((a, b) => {
    const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    // If same priority, sort by creation date (newer first)
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
};

export const generateId = () => {
  return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const createTask = (taskData) => {
  return {
    id: generateId(),
    title: taskData.title || '',
    description: taskData.description || '',
    priority: taskData.priority || 'low',
    tags: taskData.tags || [],
    dueDate: taskData.dueDate || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
};

export const filterTasks = (tasks, searchTerm, filterPriority, filterTags) => {
  return tasks.filter(task => {
    // Search filter
    const matchesSearch = !searchTerm ||
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());

    // Priority filter
    const matchesPriority = !filterPriority || task.priority === filterPriority;

    // Tags filter
    const matchesTags = filterTags.length === 0 ||
      filterTags.some(tag => task.tags.includes(tag));

    return matchesSearch && matchesPriority && matchesTags;
  });
};

export const exportToJSON = (tasks) => {
  const dataStr = JSON.stringify(tasks, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `kanban-tasks-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToCSV = (tasks) => {
  // Flatten all tasks into a single array
  const allTasks = [
    ...tasks.todo.map(t => ({ ...t, status: 'To Do' })),
    ...tasks.inProgress.map(t => ({ ...t, status: 'In Progress' })),
    ...tasks.completed.map(t => ({ ...t, status: 'Completed' }))
  ];

  if (allTasks.length === 0) {
    alert('No tasks to export');
    return;
  }

  // CSV headers
  const headers = ['Title', 'Description', 'Priority', 'Tags', 'Due Date', 'Status', 'Created At'];

  // CSV rows
  const rows = allTasks.map(task => [
    task.title,
    task.description,
    task.priority,
    task.tags.join('; '),
    task.dueDate || '',
    task.status,
    new Date(task.createdAt).toLocaleDateString()
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const dataBlob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `kanban-tasks-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export const importFromJSON = (file, callback) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const tasks = JSON.parse(e.target.result);
      // Validate structure
      if (tasks.todo && tasks.inProgress && tasks.completed) {
        callback(tasks);
      } else {
        alert('Invalid file format. Expected JSON with todo, inProgress, and completed arrays.');
      }
    } catch (error) {
      alert('Error parsing JSON file: ' + error.message);
    }
  };
  reader.readAsText(file);
};
