import { Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import { sortTasksByPriority } from '../utils/taskUtils';
import './Column.css';

const Column = ({ columnId, title, tasks, onEdit, onDelete, onAddTask }) => {
  const sortedTasks = sortTasksByPriority(tasks);

  const getColumnClass = (columnId) => {
    const classes = {
      todo: 'column-todo',
      inProgress: 'column-in-progress',
      completed: 'column-completed'
    };
    return classes[columnId] || '';
  };

  return (
    <div className={`column ${getColumnClass(columnId)}`}>
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>

      <button className="add-task-btn" onClick={() => onAddTask(columnId)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Add Task
      </button>

      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column-content ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
          >
            {sortedTasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={snapshot.isDragging ? 'dragging' : ''}
                  >
                    <TaskCard
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}

            {sortedTasks.length === 0 && (
              <div className="empty-column">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="9" x2="15" y2="15"></line>
                  <line x1="15" y1="9" x2="9" y2="15"></line>
                </svg>
                <p>No tasks yet</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;
