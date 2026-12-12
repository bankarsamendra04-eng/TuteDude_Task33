import TaskItem from './TaskItem';

function TaskList({
  tasks,
  loading,
  searchQuery,
  statusFilter,
  busyTaskId,
  onToggleComplete,
  onUpdateTask,
  onDeleteTask,
}) {
  if (loading) {
    return <p className="state-message">Loading tasks...</p>;
  }

  if (tasks.length === 0) {
    if (searchQuery.trim()) {
      return (
        <p className="state-message">
          No tasks matched "{searchQuery.trim()}". Try a different search term.
        </p>
      );
    }
    if (statusFilter !== 'all') {
      return <p className="state-message">No {statusFilter} tasks found.</p>;
    }
    return <p className="state-message">No tasks yet. Add your first task above.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isBusy={busyTaskId === task.id}
          onToggleComplete={onToggleComplete}
          onUpdateTask={onUpdateTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
