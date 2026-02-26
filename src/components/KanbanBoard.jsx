import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';
import './KanbanBoard.css';

const KanbanBoard = ({ tasks, onTaskMove, onEdit, onDelete, onAddTask, searchTerm, filterPriority, filterTags }) => {
  const handleDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    // Dropped outside a valid droppable
    if (!destination) {
      return;
    }

    // Dropped in the same position
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    onTaskMove(draggableId, source.droppableId, destination.droppableId);
  };

  const columns = [
    { id: 'todo', title: 'To Do', tasks: tasks.todo },
    { id: 'inProgress', title: 'In Progress', tasks: tasks.inProgress },
    { id: 'completed', title: 'Completed', tasks: tasks.completed }
  ];

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="kanban-board">
        {columns.map((column) => (
          <Column
            key={column.id}
            columnId={column.id}
            title={column.title}
            tasks={column.tasks}
            onEdit={onEdit}
            onDelete={onDelete}
            onAddTask={onAddTask}
          />
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
