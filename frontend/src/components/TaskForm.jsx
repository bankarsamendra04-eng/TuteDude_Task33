import { useState } from 'react';

function TaskForm({ onAddTask, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFormError('Please enter a task title.');
      return;
    }

    setFormError('');
    const success = await onAddTask({
      title: trimmedTitle,
      description: description.trim(),
    });

    if (success) {
      setTitle('');
      setDescription('');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="task-title" className="sr-only">
          Task title
        </label>
        <input
          id="task-title"
          type="text"
          className="input"
          placeholder="Add a new task title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (formError) setFormError('');
          }}
          disabled={isSubmitting}
          maxLength={120}
        />
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add Task'}
        </button>
      </div>

      <div className="form-row">
        <label htmlFor="task-description" className="sr-only">
          Task description (optional)
        </label>
        <textarea
          id="task-description"
          className="input textarea"
          placeholder="Optional description or notes..."
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isSubmitting}
          maxLength={500}
        />
      </div>

      {formError && <p className="field-error">{formError}</p>}
    </form>
  );
}

export default TaskForm;
