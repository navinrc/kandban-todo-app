# Kanban Board To Do App

A feature-rich Kanban board application built with React and Vite for managing tasks efficiently.

## Features

### Core Functionality
- **Three-column Kanban board**: To Do, In Progress, and Completed
- **Drag and drop**: Seamlessly move tasks between columns
- **Task management**: Create, edit, and delete tasks
- **Auto-save**: All changes are automatically saved to localStorage

### Task Properties
- **Title**: Clear task identification
- **Description**: Detailed task information
- **Priority levels**: Low, High, and Critical
- **Tags**: Categorize tasks with custom tags
- **Due dates**: Set deadlines for tasks

### Advanced Features
- **Priority sorting**: Tasks automatically sorted by priority (Critical → High → Low)
- **Search**: Find tasks by title or description
- **Filters**: Filter by priority and tags
- **Export**: Download your tasks as JSON or CSV
- **Import**: Import tasks from JSON files
- **Responsive design**: Works on desktop, tablet, and mobile

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development

The app will be available at `http://localhost:5173/`

## Usage

### Creating Tasks
1. Click the "Add Task" button in any column
2. Fill in the task details (title is required)
3. Set priority level (Low, High, or Critical)
4. Add tags (comma-separated)
5. Optionally set a due date
6. Click "Create Task"

### Moving Tasks
- Drag and drop tasks between columns to update their status
- Tasks are automatically sorted by priority within each column

### Editing Tasks
- Click the edit icon on any task card
- Modify the task details
- Click "Update Task" to save changes

### Deleting Tasks
- Click the delete icon on any task card
- Confirm the deletion

### Search and Filter
- Use the search bar to find tasks by title or description
- Click the filter icon to show advanced filters
- Filter by priority or select multiple tags
- Click the "X" button to clear all filters

### Export and Import
- **Export JSON**: Download all tasks in JSON format
- **Export CSV**: Download tasks as a CSV spreadsheet
- **Import**: Upload a previously exported JSON file to restore tasks

## Data Storage

All tasks are automatically saved to your browser's localStorage. Your data persists across browser sessions and will be available when you return to the app.

## Tech Stack

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **@hello-pangea/dnd**: Drag and drop functionality
- **date-fns**: Date formatting
- **CSS**: Custom styling with modern CSS features

## Project Structure

```
src/
├── components/
│   ├── KanbanBoard.jsx       # Main board container
│   ├── Column.jsx             # Individual column component
│   ├── TaskCard.jsx           # Task card display
│   ├── TaskForm.jsx           # Add/edit task modal
│   ├── SearchFilter.jsx       # Search and filter controls
│   └── ExportImport.jsx       # Export/import functionality
├── utils/
│   ├── localStorage.js        # LocalStorage management
│   └── taskUtils.js           # Task utilities and helpers
├── App.jsx                    # Main app component
├── App.css                    # App styles
└── main.jsx                   # App entry point
```

## Browser Support

This app works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- localStorage API

## License

MIT
