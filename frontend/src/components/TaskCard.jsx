const isOverdue = (task) => {
  if (!task.dueDate || task.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(task.dueDate) < today;
};

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day:   'numeric',
    year:  'numeric',
  });
};

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const overdue = isOverdue(task);

  return (
    <article
      className={`task-card ${task.completed ? 'completed-card' : ''} ${overdue ? 'overdue-card' : ''}`}
    >
      {/* Checkbox */}
      <button
        id={`toggle-${task._id}`}
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task._id)}
        title={task.completed ? 'Mark incomplete' : 'Mark complete'}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      />

      {/* Body */}
      <div className="task-body">
        <p className={`task-title ${task.completed ? 'done' : ''}`}>
          {task.title}
        </p>

        {task.description && (
          <p className="task-description">{task.description}</p>
        )}

        <div className="task-meta">
          {task.dueDate && !overdue && !task.completed && (
            <span className="badge badge-due">Due {formatDate(task.dueDate)}</span>
          )}
          {overdue && (
            <span className="badge badge-overdue">Overdue · {formatDate(task.dueDate)}</span>
          )}
          {task.completed && task.dueDate && (
            <span className="badge badge-due">{formatDate(task.dueDate)}</span>
          )}
          {task.completed && (
            <span className="badge badge-done">Completed</span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        <button
          id={`edit-${task._id}`}
          className="btn-icon"
          onClick={() => onEdit(task)}
          title="Edit"
          aria-label="Edit task"
        >
          ✎
        </button>
        <button
          id={`delete-${task._id}`}
          className="btn-icon delete"
          onClick={() => onDelete(task._id)}
          title="Delete"
          aria-label="Delete task"
        >
          ✕
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
