import { useState, useMemo } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';
import TaskModal from './TaskModal';
import { showToast } from './Toast';
import './Board.css';

const Board = ({ boardData, onDragEnd, addTask, updateTask, deleteTask, addColumn, deleteColumn, searchQuery, filterPriority }) => {
  const [modalState, setModalState] = useState({ open: false, task: null, columnId: null });
  const [addingColumn, setAddingColumn] = useState(false);
  const [newColTitle, setNewColTitle] = useState('');

  const openAddModal = (columnId) => setModalState({ open: true, task: null, columnId });
  const openEditModal = (task) => setModalState({ open: true, task, columnId: null });
  const closeModal = () => setModalState({ open: false, task: null, columnId: null });

  const handleSave = (form) => {
    if (modalState.task) {
      updateTask(modalState.task.id, form);
      showToast('Task updated successfully');
    } else {
      addTask(form.columnId || modalState.columnId, form);
      showToast('Task created!');
    }
  };

  const handleDelete = (taskId, columnId) => {
    deleteTask(taskId, columnId);
    showToast('Task deleted', 'info');
  };

  const handleAddColumn = () => {
    if (!newColTitle.trim()) return;
    addColumn(newColTitle.trim());
    setNewColTitle('');
    setAddingColumn(false);
    showToast(`Column "${newColTitle.trim()}" added`);
  };

  const handleDeleteColumn = (columnId) => {
    deleteColumn(columnId);
    showToast('Column deleted', 'info');
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return Object.fromEntries(
      Object.entries(boardData.tasks).map(([id, task]) => {
        const matchesSearch =
          !q ||
          task.title.toLowerCase().includes(q) ||
          (task.description || '').toLowerCase().includes(q) ||
          (task.assignee || '').toLowerCase().includes(q);
        const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
        return [id, matchesSearch && matchesPriority ? task : null];
      })
    );
  }, [boardData.tasks, searchQuery, filterPriority]);

  const isFiltering = searchQuery || filterPriority !== 'all';

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          {boardData.columnOrder.map((colId) => {
            const column = boardData.columns[colId];
            const columnTasks = column.taskIds
              .map((tid) => filteredTasks[tid])
              .filter(Boolean);
            return (
              <Column
                key={column.id}
                column={column}
                tasks={columnTasks}
                onAddTask={openAddModal}
                onEditTask={openEditModal}
                onDeleteTask={handleDelete}
                onDeleteColumn={handleDeleteColumn}
              />
            );
          })}

          {/* Add Column */}
          <div className="add-column-area">
            {addingColumn ? (
              <div className="add-column-form">
                <input
                  autoFocus
                  type="text"
                  value={newColTitle}
                  onChange={(e) => setNewColTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddColumn();
                    if (e.key === 'Escape') { setAddingColumn(false); setNewColTitle(''); }
                  }}
                  placeholder="Column name..."
                  className="add-col-input"
                />
                <div className="add-col-actions">
                  <button className="add-col-confirm" onClick={handleAddColumn} disabled={!newColTitle.trim()}>
                    Add
                  </button>
                  <button className="add-col-cancel" onClick={() => { setAddingColumn(false); setNewColTitle(''); }}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button className="add-column-btn" onClick={() => setAddingColumn(true)}>
                <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
                  <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Add Column
              </button>
            )}
          </div>
        </div>
      </DragDropContext>

      {isFiltering && (
        <div className="filter-notice">
          Showing filtered results · <strong>{Object.values(filteredTasks).filter(Boolean).length}</strong> tasks visible
        </div>
      )}

      <TaskModal
        isOpen={modalState.open}
        onClose={closeModal}
        onSave={handleSave}
        task={modalState.task}
        columns={boardData.columns}
        defaultColumnId={modalState.columnId}
      />
    </>
  );
};

export default Board;
