import { useState, useEffect, useCallback } from 'react';
import './index.css';

import * as api from './api/tasks';
import Header        from './components/Header';
import SearchBar     from './components/SearchBar';
import FilterTabs    from './components/FilterTabs';
import TaskList      from './components/TaskList';
import TaskForm      from './components/TaskForm';
import ConfirmDialog from './components/ConfirmDialog';

// ── Toast helper ──────────────────────────────────────────
const Toast = ({ toast }) => {
  if (!toast) return null;
  return (
    <div className={`toast ${toast.type}`} role="alert">
      {toast.message}
    </div>
  );
};

// ── Main App ──────────────────────────────────────────────
function App() {
  const [tasks,          setTasks]          = useState([]);
  const [filter,         setFilter]         = useState('all');
  const [search,         setSearch]         = useState('');
  const [showForm,       setShowForm]       = useState(false);
  const [editingTask,    setEditingTask]    = useState(null);
  const [deletingId,     setDeletingId]     = useState(null);
  const [toast,          setToast]          = useState(null);
  const [loading,        setLoading]        = useState(true);

  // ── Toast helper ────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // ── Fetch tasks on mount ────────────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.fetchTasks();
        setTasks(data);
      } catch {
        showToast('Failed to load tasks.', 'error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [showToast]);

  // ── Create task ─────────────────────────────────────────
  const handleCreate = async (formData) => {
    try {
      const { data } = await api.createTask(formData);
      setTasks((prev) => [data, ...prev]);
      setShowForm(false);
      showToast('Task added successfully!');
    } catch {
      showToast('Failed to add task.', 'error');
    }
  };

  // ── Update task ─────────────────────────────────────────
  const handleUpdate = async (formData) => {
    try {
      const { data } = await api.updateTask(editingTask._id, formData);
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      setEditingTask(null);
      showToast('Task updated!');
    } catch {
      showToast('Failed to update task.', 'error');
    }
  };

  // ── Toggle complete ─────────────────────────────────────
  const handleToggle = async (id) => {
    try {
      const { data } = await api.toggleTask(id);
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch {
      showToast('Failed to update task.', 'error');
    }
  };

  // ── Delete task ─────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    try {
      await api.deleteTask(deletingId);
      setTasks((prev) => prev.filter((t) => t._id !== deletingId));
      setDeletingId(null);
      showToast('Task deleted.');
    } catch {
      showToast('Failed to delete task.', 'error');
    }
  };

  // ── Derived: filtered + searched list ───────────────────
  const visibleTasks = tasks
    .filter((t) => {
      if (filter === 'active')    return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    })
    .filter((t) =>
      search.trim()
        ? t.title.toLowerCase().includes(search.trim().toLowerCase())
        : true
    );

  return (
    <>
      <main className="app-wrapper">
        <Header tasks={tasks} />

        {/* Controls row */}
        <div className="controls-row">
          <SearchBar search={search} setSearch={setSearch} />
          <button
            id="add-task-btn"
            className="btn-add"
            onClick={() => { setEditingTask(null); setShowForm(true); }}
          >
            + Add Task
          </button>
        </div>

        {/* Filter Tabs */}
        <FilterTabs filter={filter} setFilter={setFilter} tasks={tasks} />

        {/* Task List */}
        {loading ? (
          <div className="empty-state">
            <div className="empty-icon" style={{ animation: 'pulse 1.2s infinite', fontFamily: 'monospace' }}>◌</div>
            <h3>Loading tasks...</h3>
          </div>
        ) : (
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            search={search}
            onToggle={handleToggle}
            onEdit={(task) => { setEditingTask(task); setShowForm(true); }}
            onDelete={(id) => setDeletingId(id)}
          />
        )}
      </main>

      {/* Add / Edit Modal */}
      {showForm && (
        <TaskForm
          editingTask={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onClose={() => { setShowForm(false); setEditingTask(null); }}
        />
      )}

      {/* Delete Confirmation */}
      {deletingId && (
        <ConfirmDialog
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingId(null)}
        />
      )}

      {/* Toast */}
      <Toast toast={toast} />
    </>
  );
}

export default App;
