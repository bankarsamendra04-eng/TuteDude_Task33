import { useState } from 'react';
import { getTaskById, getErrorMessage } from '../api/taskApi';

function TaskItem({ task, isBusy, onToggleComplete, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [editError, setEditError] = useState('');
  const [details, setDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState('');

  function startEditing() {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditError('');
    setIsEditing(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (isBusy) return;

    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      setEditError('Task title cannot be empty.');
      return;
    }

    setEditError('');
    const success = await onUpdateTask(task.id, {
      title: trimmedTitle,
      description: editDescription.trim(),
    });

    if (success) {
      setIsEditing(false);
      if (details) {
        setDetails({
          ...details,
          title: trimmedTitle,
          description: editDescription.trim(),
        });
      }
    }
  }

  async function handleToggleDetails() {
    if (details) {
      setDetails(null);
      setDetailsError('');
      return;
    }

    setLoadingDetails(true);
    setDetailsError('');
    try {
      const data = await getTaskById(task.id);
      setDetails(data.task);
    } catch (err) {
      setDetailsError(getErrorMessage(err, 'Unable to load task details.'));
    } finally {
      setLoadingDetails(false);
    }
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : 'pending'}`}>
      {isEditing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <input
            type="text"
            className="input"
            value={editTitle}
            onChange={(e) => {
              setEditTitle(e.target.value);
              if (editError) setEditError('');
            }}
            disabled={isBusy}
            aria-label="Edit task title"
            maxLength={120}
          />
          <textarea
            className="input textarea"
            rows={2}
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            disabled={isBusy}
            placeholder="Task description (optional)"
            aria-label="Edit task description"
            maxLength={500}
          />
          {editError && <p className="field-error">{editError}</p>}
          <div className="edit-actions">
            <button type="submit" className="btn btn-primary btn-sm" disabled={isBusy}>
              {isBusy ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setIsEditing(false)}
              disabled={isBusy}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="task-main">
            <input
              type="checkbox"
              className="task-checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task)}
              disabled={isBusy}
              aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'completed'}`}
            />

            <div className="task-content">
              <div className="task-header-row">
                <span className="task-title">{task.title}</span>
                <span className={`status-badge ${task.completed ? 'done' : 'open'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
              {task.description && <p className="task-description">{task.description}</p>}
            </div>
          </div>

          <div className="task-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleToggleDetails}
              disabled={isBusy || loadingDetails}
            >
              {loadingDetails ? 'Loading...' : details ? 'Hide Info' : 'Details'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={startEditing}
              disabled={isBusy}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDeleteTask(task.id)}
              disabled={isBusy}
            >
              {isBusy ? 'Working...' : 'Delete'}
            </button>
          </div>

          {detailsError && <p className="field-error">{detailsError}</p>}

          {details && (
            <div className="task-details">
              <span>Created: {new Date(details.createdAt).toLocaleString()}</span>
              <span>Updated: {new Date(details.updatedAt).toLocaleString()}</span>
            </div>
          )}
        </>
      )}
    </li>
  );
}

export default TaskItem;
