import { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { LABELS, PRIORITIES } from '../data/initialData';
import { formatDueDate, getDueDateStatus } from '../utils/dateUtils';
import './TaskCard.css';

const TaskCard = ({ task, index, columnId, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  const priority = PRIORITIES.find((p) => p.id === task.priority);
  const dueDateLabel = formatDueDate(task.dueDate);
  const dueDateStatus = getDueDateStatus(task.dueDate);
  const taskLabels = (task.labels || []).map((lid) => LABELS.find((l) => l.id === lid)).filter(Boolean);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {/* Priority stripe */}
          <div className="priority-stripe" style={{ background: priority?.color }} />

          <div className="task-card-inner">
            {/* Labels */}
            {taskLabels.length > 0 && (
              <div className="label-row">
                {taskLabels.map((label) => (
                  <span key={label.id} className="label-chip" style={{ '--label-color': label.color }}>
                    {label.name}
                  </span>
                ))}
              </div>
            )}

            {/* Title + menu */}
            <div className="task-header-row">
              <h3 className="task-title">{task.title}</h3>
              <div className="task-menu-wrapper">
                <button
                  className="task-menu-btn"
                  onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                >
                  ···
                </button>
                {showMenu && (
                  <div className="task-menu-dropdown" onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => { onEdit(task); setShowMenu(false); }}>
                      <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                        <path d="M11.5 2.5l2 2-9 9H2.5v-2l9-9z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                      </svg>
                      Edit task
                    </button>
                    <button className="danger" onClick={() => { onDelete(task.id, columnId); setShowMenu(false); }}>
                      <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                        <path d="M3 4h10M6 4V2.5h4V4M5 4v8.5a.5.5 0 0 0 .5.5h5a.5.5 0 0 0 .5-.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}

            {/* Footer */}
            <div className="task-footer">
              <div className="task-meta">
                {task.dueDate && (
                  <span className={`due-date due-date--${dueDateStatus}`}>
                    <svg viewBox="0 0 14 14" fill="none" width="11" height="11">
                      <rect x="1.5" y="2.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M5 1v3M9 1v3M1.5 6h11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    {dueDateLabel}
                  </span>
                )}
                {task.attachments > 0 && (
                  <span className="meta-chip">
                    <svg viewBox="0 0 14 14" fill="none" width="11" height="11">
                      <path d="M12 6.5L6.5 12a3.5 3.5 0 0 1-5-5l6-6a2 2 0 0 1 2.83 2.83L5.5 9.17a.5.5 0 0 1-.71-.71l4.5-4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                    </svg>
                    {task.attachments}
                  </span>
                )}
                {task.comments > 0 && (
                  <span className="meta-chip">
                    <svg viewBox="0 0 14 14" fill="none" width="11" height="11">
                      <path d="M2 2.5h10a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5H5l-3 2V3a.5.5 0 0 1 .5-.5z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
                    </svg>
                    {task.comments}
                  </span>
                )}
              </div>

              <div className="task-assignee-row">
                {task.assignee && (
                  <div className="assignee-avatar" title={task.assignee}>
                    {task.assignee.charAt(0)}
                  </div>
                )}
                <div className="priority-badge" style={{ '--p-color': priority?.color }}>
                  {task.priority}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
