import { useState } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import './Column.css';

const COLUMN_COLORS = {
  'col-1': { bg: '#f0f3ff', accent: '#5b7cfa', dot: '#818cf8' },
  'col-2': { bg: '#fff7ed', accent: '#f59e0b', dot: '#fbbf24' },
  'col-3': { bg: '#f0fdf4', accent: '#10b981', dot: '#34d399' },
  'col-4': { bg: '#fdf4ff', accent: '#8b5cf6', dot: '#a78bfa' },
};

const Column = ({ column, tasks, onAddTask, onEditTask, onDeleteTask, onDeleteColumn }) => {
  const [showAddHint, setShowAddHint] = useState(false);
  const colors = COLUMN_COLORS[column.id] || { bg: '#f3f4f6', accent: '#6b7280', dot: '#9ca3af' };

  return (
    <div className="column" style={{ '--col-accent': colors.accent, '--col-bg': colors.bg }}>
      {/* Column header */}
      <div className="column-header">
        <div className="column-header-left">
          <span className="column-dot" style={{ background: colors.dot }} />
          <span className="column-icon">{column.icon}</span>
          <h2 className="column-title">{column.title}</h2>
          <span className="column-count">{tasks.length}</span>
        </div>
        <div className="column-header-right">
          <button
            className="col-add-btn"
            onClick={() => onAddTask(column.id)}
            title="Add task"
          >
            <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <button
            className="col-menu-btn"
            onClick={() => {
              if (window.confirm(`Delete column "${column.title}" and all its tasks?`)) {
                onDeleteColumn(column.id);
              }
            }}
            title="Delete column"
          >
            <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
              <path d="M2 4h12M5 4V2.5h6V4M4 4v9a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            className={`column-body ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                columnId={column.id}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}

            {/* Empty state */}
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="column-empty">
                <div className="empty-icon">📭</div>
                <p>No tasks here</p>
                <button className="empty-add-btn" onClick={() => onAddTask(column.id)}>
                  + Add a task
                </button>
              </div>
            )}

            {/* Drop hint */}
            {snapshot.isDraggingOver && (
              <div className="drop-hint">Drop here</div>
            )}
          </div>
        )}
      </Droppable>

      {/* Add task button at bottom */}
      <button className="col-bottom-add" onClick={() => onAddTask(column.id)}>
        <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Add task
      </button>
    </div>
  );
};

export default Column;
