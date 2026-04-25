import { useState, useEffect, useRef } from 'react';
import { LABELS, PRIORITIES } from '../data/initialData';
import './TaskModal.css';

const TaskModal = ({ isOpen, onClose, onSave, task, columns, defaultColumnId }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    labels: [],
    priority: 'medium',
    dueDate: '',
    assignee: '',
    columnId: defaultColumnId || '',
  });
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (task) {
        setForm({
          title: task.title || '',
          description: task.description || '',
          labels: task.labels || [],
          priority: task.priority || 'medium',
          dueDate: task.dueDate || '',
          assignee: task.assignee || '',
          columnId: defaultColumnId || '',
        });
      } else {
        setForm({
          title: '',
          description: '',
          labels: [],
          priority: 'medium',
          dueDate: '',
          assignee: '',
          columnId: defaultColumnId || Object.keys(columns)[0] || '',
        });
      }
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen, task, defaultColumnId]);

  if (!isOpen) return null;

  const toggleLabel = (lid) => {
    setForm((f) => ({
      ...f,
      labels: f.labels.includes(lid) ? f.labels.filter((l) => l !== lid) : [...f.labels, lid],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Task Title <span className="required">*</span></label>
            <input
              ref={inputRef}
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="What needs to be done?"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Add a more detailed description..."
              className="form-textarea"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <div className="priority-select">
                {PRIORITIES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`priority-btn ${form.priority === p.id ? 'selected' : ''}`}
                    style={{ '--p-color': p.color }}
                    onClick={() => setForm((f) => ({ ...f, priority: p.id }))}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm((f) => ({ ...f, dueDate: e.target.value }))}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            {!task && (
              <div className="form-group">
                <label>Column</label>
                <select
                  value={form.columnId}
                  onChange={(e) => setForm((f) => ({ ...f, columnId: e.target.value }))}
                  className="form-select"
                >
                  {Object.values(columns).map((col) => (
                    <option key={col.id} value={col.id}>
                      {col.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label>Assignee</label>
              <input
                type="text"
                value={form.assignee}
                onChange={(e) => setForm((f) => ({ ...f, assignee: e.target.value }))}
                placeholder="Name or initials"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Labels</label>
            <div className="label-select">
              {LABELS.map((label) => (
                <button
                  key={label.id}
                  type="button"
                  className={`label-select-btn ${form.labels.includes(label.id) ? 'selected' : ''}`}
                  style={{ '--l-color': label.color }}
                  onClick={() => toggleLabel(label.id)}
                >
                  {form.labels.includes(label.id) && <span>✓</span>}
                  {label.name}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save" disabled={!form.title.trim()}>
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
