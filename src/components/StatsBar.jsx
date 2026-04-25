import './StatsBar.css';

const StatsBar = ({ boardData }) => {
  const allTasks = Object.values(boardData.tasks);
  const total = allTasks.length;
  const done = boardData.columns['col-4']?.taskIds.length || 0;
  const overdue = allTasks.filter((t) => {
    if (!t.dueDate) return false;
    const d = new Date(t.dueDate + 'T00:00:00');
    return d < new Date() && d.toDateString() !== new Date().toDateString();
  }).length;
  const highPriority = allTasks.filter((t) => t.priority === 'high').length;
  const completion = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-item">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total Tasks</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-value--green">{done}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-value--red">{overdue}</span>
        <span className="stat-label">Overdue</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item">
        <span className="stat-value stat-value--amber">{highPriority}</span>
        <span className="stat-label">High Priority</span>
      </div>
      <div className="stat-divider" />
      <div className="stat-item stat-item--progress">
        <div className="progress-label">
          <span className="stat-label">Progress</span>
          <span className="stat-value stat-value--blue">{completion}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${completion}%` }} />
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
