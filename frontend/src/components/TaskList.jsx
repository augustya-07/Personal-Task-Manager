import TaskCard from './TaskCard';

const EMPTY_MESSAGES = {
  all: {
    icon: '○',
    title: 'No tasks yet',
    sub: 'Hit "Add Task" to get started.',
  },
  active: {
    icon: '✓',
    title: 'Nothing left to do',
    sub: "You're all caught up.",
  },
  completed: {
    icon: '◎',
    title: 'No completed tasks',
    sub: 'Finish a task to see it here.',
  },
  search: {
    icon: '⌕',
    title: 'No results found',
    sub: 'Try a different search term.',
  },
};

const TaskList = ({ tasks, filter, search, onToggle, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    const msg = search ? EMPTY_MESSAGES.search : EMPTY_MESSAGES[filter];
    return (
      <div className="empty-state">
        <div className="empty-icon" style={{ fontFamily: 'monospace', fontSize: 36 }}>
          {msg.icon}
        </div>
        <h3>{msg.title}</h3>
        <p>{msg.sub}</p>
      </div>
    );
  }

  return (
    <ul className="task-list" aria-label="Task list">
      {tasks.map((task) => (
        <li key={task._id} style={{ listStyle: 'none' }}>
          <TaskCard
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
