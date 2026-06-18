const Header = ({ tasks }) => {
  const activeCount    = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) =>  t.completed).length;

  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-icon">✓</div>
        <h1>My Task-Manager</h1>
      </div>
      <p className="header-subtitle">Your tasks, your way.</p>

      <div className="header-stats">
        <span className="stat-chip active">
          <span className="dot" />
          {activeCount} active
        </span>
        <span className="stat-chip completed">
          <span className="dot" />
          {completedCount} done
        </span>
      </div>
    </header>
  );
};

export default Header;
