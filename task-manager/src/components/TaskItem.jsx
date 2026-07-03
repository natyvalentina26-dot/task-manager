import { useState } from 'react'

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  const [priority, setPriority] = useState(task.priority || 'medium')
  const [category, setCategory] = useState(task.category || '')
  const [dueDate, setDueDate] = useState(task.dueDate || '')

  function handleSave() {
    const trimmed = draft.trim()

    if (!trimmed) {
      setDraft(task.title)
      setIsEditing(false)
      return
    }

    onEdit(task.id, trimmed, priority, category.trim(), dueDate)
    setIsEditing(false)
  }

  const isOverdue = !task.done && task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0))

  return (
    <li className={`task-item ${task.done ? 'done' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        {isEditing ? (
          <div className="edit-fields">
            <input
              className="edit-input"
              value={draft}
              autoFocus
              onChange={(event) => setDraft(event.target.value)}
              onBlur={handleSave}
              onKeyDown={(event) => {
                if (event.key === 'Enter') handleSave()
                if (event.key === 'Escape') {
                  setDraft(task.title)
                  setIsEditing(false)
                }
              }}
            />
            <select
              className="priority-select"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
            <input
              className="category-input"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="Categoría"
            />
            <input
              className="date-input"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </div>
        ) : (
          <>
            <span>{task.title}</span>
            <span className={`priority-badge ${task.priority || 'medium'}`}> {
              task.priority === 'high' ? 'Alta' : task.priority === 'low' ? 'Baja' : 'Media'
            }</span>
            {task.category ? <span className="category-pill">{task.category}</span> : null}
            {task.dueDate ? <span className="date-pill">{task.dueDate}</span> : null}
            {isOverdue ? <span className="overdue-pill urgent-pill">Urgente</span> : null}
          </>
        )}
      </label>
      <div className="task-actions">
        {!isEditing ? (
          <button
            type="button"
            className="edit-btn"
            onClick={() => setIsEditing(true)}
            aria-label={`Editar ${task.title}`}
          >
            ✎
          </button>
        ) : null}
        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label={`Eliminar ${task.title}`}
        >
          ✕
        </button>
      </div>
    </li>
  )
}
