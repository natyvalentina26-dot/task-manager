import { useState } from 'react'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    const normalizedCategory = category.trim()
    if (!trimmed) return
    onAdd(trimmed, priority, normalizedCategory, dueDate)
    setTitle('')
    setPriority('medium')
    setCategory('')
    setDueDate('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="¿Qué hay que hacer?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Nueva tarea"
      />
      <select
        className="priority-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="Prioridad de la tarea"
      >
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>
      <input
        type="text"
        className="category-input"
        placeholder="Categoría"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Categoría de la tarea"
      />
      <input
        type="date"
        className="date-input"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        aria-label="Fecha de vencimiento"
      />
      <button type="submit">Agregar</button>
    </form>
  )
}
