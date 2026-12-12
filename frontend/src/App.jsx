import { useEffect, useState } from 'react';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getErrorMessage,
} from './api/taskApi';
import TaskForm from './components/TaskForm';
import SearchBar from './components/SearchBar';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState(null);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let isCancelled = false;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getTasks(searchQuery);
        if (!isCancelled) {
          setTasks(data.tasks || []);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(getErrorMessage(err, 'Failed to load tasks.'));
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }, 200);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  async function handleAddTask(newTaskData) {
    setSubmitting(true);
    setError('');
    setFeedback('');
    try {
      const data = await createTask(newTaskData);
      if (searchQuery.trim()) {
        const refreshed = await getTasks(searchQuery);
        setTasks(refreshed.tasks || []);
      } else {
        setTasks((prev) => [data.task, ...prev]);
      }
      setFeedback('Task added.');
      return true;
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to add task.'));
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleComplete(task) {
    setBusyTaskId(task.id);
    setError('');
    setFeedback('');
    try {
      const data = await updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((item) => (item.id === task.id ? data.task : item)));
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update task status.'));
    } finally {
      setBusyTaskId(null);
    }
  }

  async function handleUpdateTask(id, updates) {
    setBusyTaskId(id);
    setError('');
    setFeedback('');
    try {
      const data = await updateTask(id, updates);
      setTasks((prev) => prev.map((item) => (item.id === id ? data.task : item)));
      setFeedback('Task updated.');
      return true;
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update task.'));
      return false;
    } finally {
      setBusyTaskId(null);
    }
  }

  async function handleDeleteTask(id) {
    setBusyTaskId(id);
    setError('');
    setFeedback('');
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((item) => item.id !== id));
      setFeedback('Task deleted.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete task.'));
    } finally {
      setBusyTaskId(null);
    }
  }

  const visibleTasks = tasks.filter((task) => {
    if (statusFilter === 'completed') return task.completed;
    if (statusFilter === 'pending') return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>To-Do List</h1>
        <div className="stats">
          <span>Total: {tasks.length}</span>
          <span>Pending: {pendingCount}</span>
          <span>Completed: {completedCount}</span>
        </div>
      </header>

      <section className="card">
        <TaskForm onAddTask={handleAddTask} isSubmitting={submitting} />
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button type="button" className="alert-close" onClick={() => setError('')}>
            Dismiss
          </button>
        </div>
      )}

      {feedback && !error && (
        <div className="alert alert-success" role="status">
          <span>{feedback}</span>
          <button type="button" className="alert-close" onClick={() => setFeedback('')}>
            Dismiss
          </button>
        </div>
      )}

      <section className="card">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onFilterChange={setStatusFilter}
        />

        <TaskList
          tasks={visibleTasks}
          loading={loading}
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          busyTaskId={busyTaskId}
          onToggleComplete={handleToggleComplete}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      </section>
    </main>
  );
}

export default App;
