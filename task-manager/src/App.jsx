import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import FilterBar from './components/FilterBar.jsx'

const STORAGE_KEY = 'task-manager:tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function TaskPage({
  title,
  description,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onEditTask,
  filter,
  onFilterChange,
  counts,
  selectedCategory,
  onCategoryChange,
  selectedPriority,
  onPriorityChange,
  selectedDateFilter,
  onDateFilterChange,
  sortOrder,
  onSortChange,
  categories,
  showForm = true,
  showFilters = true,
  showClearCompletedButton = false,
  onClearCompleted,
  showCompleteAllButton = false,
  onCompleteAll,
}) {
  const filteredTasks = useMemo(() => {
    let nextTasks = tasks
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (filter === 'active') {
      nextTasks = nextTasks.filter((task) => !task.done)
    } else if (filter === 'done') {
      nextTasks = nextTasks.filter((task) => task.done)
    }

    if (selectedCategory !== 'all') {
      nextTasks = nextTasks.filter(
        (task) => (task.category || '').toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    if (selectedPriority !== 'all') {
      nextTasks = nextTasks.filter((task) => (task.priority || 'medium') === selectedPriority)
    }

    if (selectedDateFilter === 'overdue') {
      nextTasks = nextTasks.filter((task) => task.dueDate && new Date(task.dueDate) < today)
    } else if (selectedDateFilter === 'upcoming') {
      nextTasks = nextTasks.filter((task) => {
        if (!task.dueDate) return false
        const dueDate = new Date(task.dueDate)
        const diffDays = Math.round((dueDate - today) / (1000 * 60 * 60 * 24))
        return diffDays >= 0 && diffDays <= 7
      })
    }

    return [...nextTasks].sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      const isOverdueA = !a.done && a.dueDate && new Date(a.dueDate) < today
      const isOverdueB = !b.done && b.dueDate && new Date(b.dueDate) < today

      if (isOverdueA !== isOverdueB) {
        return isOverdueA ? -1 : 1
      }

      if (sortOrder === 'date') {
        const dateA = a.dueDate ? new Date(a.dueDate).getTime() : Number.POSITIVE_INFINITY
        const dateB = b.dueDate ? new Date(b.dueDate).getTime() : Number.POSITIVE_INFINITY
        return dateA - dateB
      }
      return priorityOrder[a.priority || 'medium'] - priorityOrder[b.priority || 'medium']
    })
  }, [tasks, filter, selectedCategory, selectedPriority, selectedDateFilter, sortOrder])

  return (
    <main className="app">
      <div className="hero-card">
        <div>
          <p className="hero-eyebrow">Organiza tu día</p>
          <h1>{title}</h1>
        </div>
        <div className="hero-badge">{counts.active} pendientes</div>
      </div>
      {description ? <p className="page-subtitle">{description}</p> : null}
      {showForm ? <TaskForm onAdd={onAddTask} /> : null}
      {showFilters ? (
        <>
          <FilterBar current={filter} onChange={onFilterChange} counts={counts} />
          <div className="task-filters">
            <label className="filter-field">
              <span>Ordenar por</span>
              <select value={sortOrder} onChange={(event) => onSortChange(event.target.value)}>
                <option value="priority">Prioridad</option>
                <option value="date">Fecha</option>
              </select>
            </label>
            <label className="filter-field">
              <span>Categoría</span>
              <select value={selectedCategory} onChange={(event) => onCategoryChange(event.target.value)}>
                <option value="all">Todas</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span>Prioridad</span>
              <select value={selectedPriority} onChange={(event) => onPriorityChange(event.target.value)}>
                <option value="all">Todas</option>
                <option value="low">Baja</option>
                <option value="medium">Media</option>
                <option value="high">Alta</option>
              </select>
            </label>
            <label className="filter-field">
              <span>Fecha</span>
              <select value={selectedDateFilter} onChange={(event) => onDateFilterChange(event.target.value)}>
                <option value="all">Todas</option>
                <option value="overdue">Vencidas</option>
                <option value="upcoming">Próximas</option>
              </select>
            </label>
          </div>
        </>
      ) : null}
      {showCompleteAllButton && counts.active > 0 ? (
        <button type="button" className="secondary-action-btn" onClick={onCompleteAll}>
          Marcar todas como completadas
        </button>
      ) : null}
      {showClearCompletedButton && counts.done > 0 ? (
        <button type="button" className="clear-completed-btn" onClick={onClearCompleted}>
          Limpiar completadas
        </button>
      ) : null}
      <TaskList tasks={filteredTasks} onToggle={onToggleTask} onDelete={onDeleteTask} onEdit={onEditTask} />
    </main>
  )
}

function AboutPage() {
  return (
    <main className="app about-page">
      <h1>Acerca de</h1>
      <p>
        Esta app ahora tiene varias rutas para organizar tu flujo de trabajo y
        mantener la lista de tareas accesible desde distintos puntos.
      </p>
    </main>
  )
}

function SettingsPage() {
  return (
    <main className="app">
      <h1>Configuración</h1>
      <p className="page-subtitle">
        Próximamente podrás definir colores, recordatorios y preferencias de la app.
      </p>
    </main>
  )
}

function UpcomingPage({ tasks, onToggleTask, onDeleteTask, onEditTask, onClearOverdue }) {
  const overdueCount = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return tasks.filter((task) => !task.done && task.dueDate).filter((task) => {
      const dueDate = new Date(task.dueDate)
      return dueDate < today
    }).length
  }, [tasks])

  const upcomingTasks = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return [...tasks]
      .filter((task) => !task.done && task.dueDate)
      .filter((task) => {
        const dueDate = new Date(task.dueDate)
        const diffDays = Math.round((dueDate - today) / (1000 * 60 * 60 * 24))
        return diffDays >= 0 && diffDays <= 7
      })
      .sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority || 'medium'] - priorityOrder[b.priority || 'medium']
      })
  }, [tasks])

  return (
    <main className="app">
      <h1>Próximas a vencer</h1>
      <p className="page-subtitle">
        Estas tareas tienen una fecha de vencimiento en los próximos 7 días.
      </p>
      {overdueCount > 0 ? (
        <>
          <p className="overdue-summary">Tienes {overdueCount} tarea{overdueCount > 1 ? 's' : ''} vencida{overdueCount > 1 ? 's' : ''}.</p>
          <button type="button" className="secondary-action-btn" onClick={onClearOverdue}>
            Limpiar vencidas
          </button>
        </>
      ) : null}
      <TaskList tasks={upcomingTasks} onToggle={onToggleTask} onDelete={onDeleteTask} onEdit={onEditTask} />
    </main>
  )
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [filter, setFilter] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedDateFilter, setSelectedDateFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('priority')
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const hasShownUrgentNotification = useRef(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return
    if (hasShownUrgentNotification.current || overdueCount === 0) return

    const showNotification = () => {
      const label = overdueCount > 1 ? 'tareas vencidas' : 'tarea vencida'
      new Notification('Recordatorio de tareas', {
        body: `Tienes ${overdueCount} ${label} pendiente${overdueCount > 1 ? 's' : ''}.`,
        icon: '/icon-192.png',
      })
    }

    if (Notification.permission === 'granted') {
      hasShownUrgentNotification.current = true
      showNotification()
      return
    }

    if (Notification.permission === 'default') {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          hasShownUrgentNotification.current = true
          showNotification()
        } else {
          hasShownUrgentNotification.current = true
        }
      })
    } else {
      hasShownUrgentNotification.current = true
    }
  }, [overdueCount])

  function addTask(title, priority = 'medium', category = '', dueDate = '') {
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, done: false, priority, category, dueDate },
    ])
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function editTask(id, title, priority = 'medium', category = '', dueDate = '') {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, title, priority, category, dueDate } : task)))
  }

  function clearCompleted() {
    const confirmed = window.confirm('¿Seguro que quieres borrar todas las tareas completadas?')

    if (confirmed) {
      setTasks((prev) => prev.filter((task) => !task.done))
    }
  }

  function clearOverdue() {
    const confirmed = window.confirm('¿Seguro que quieres borrar todas las tareas vencidas?')

    if (confirmed) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      setTasks((prev) => prev.filter((task) => !task.dueDate || new Date(task.dueDate) >= today))
    }
  }

  function completeAll() {
    setTasks((prev) => prev.map((task) => ({ ...task, done: true })))
  }

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((task) => !task.done).length,
      done: tasks.filter((task) => task.done).length,
    }),
    [tasks]
  )

  const categories = useMemo(
    () => [...new Set(tasks.map((task) => task.category?.trim()).filter(Boolean))],
    [tasks]
  )

  const overdueCount = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return tasks.filter((task) => !task.done && task.dueDate).filter((task) => {
      const dueDate = new Date(task.dueDate)
      return dueDate < today
    }).length
  }, [tasks])

  const upcomingCount = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return tasks.filter((task) => !task.done && task.dueDate).filter((task) => {
      const dueDate = new Date(task.dueDate)
      const diffDays = Math.round((dueDate - today) / (1000 * 60 * 60 * 24))
      return diffDays >= 0 && diffDays <= 7
    }).length
  }, [tasks])

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  return (
    <div className="app-shell">
      {overdueCount > 0 ? (
        <div className="urgent-banner" role="status">
          ⚠️ Tienes {overdueCount} tarea{overdueCount > 1 ? 's' : ''} vencida{overdueCount > 1 ? 's' : ''}.
        </div>
      ) : null}
      <nav className="top-nav">
        <NavLink to="/tasks" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Tareas
        </NavLink>
        <NavLink to="/completed" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Completadas
        </NavLink>
        <NavLink to="/upcoming" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Próximas {upcomingCount > 0 ? `(${upcomingCount})` : ''}
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Acerca de
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Configuración
        </NavLink>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label="Cambiar tema"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/tasks" replace />} />
        <Route
          path="/tasks"
          element={
            <TaskPage
              title="Mis tareas"
              description="Agrega, marca y organiza tus pendientes desde una vista clara."
              tasks={tasks}
              onAddTask={addTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              filter={filter}
              onFilterChange={setFilter}
              counts={counts}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedPriority={selectedPriority}
              onPriorityChange={setSelectedPriority}
              selectedDateFilter={selectedDateFilter}
              onDateFilterChange={setSelectedDateFilter}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              categories={categories}
              showCompleteAllButton={true}
              onCompleteAll={completeAll}
              onEditTask={editTask}
            />
          }
        />
        <Route
          path="/completed"
          element={
            <TaskPage
              title="Completadas"
              description="Aquí verás solo las tareas que ya terminaste."
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              filter="done"
              onFilterChange={() => {}}
              counts={counts}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedPriority={selectedPriority}
              onPriorityChange={setSelectedPriority}
              selectedDateFilter={selectedDateFilter}
              onDateFilterChange={setSelectedDateFilter}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              categories={categories}
              showForm={false}
              showFilters={false}
              showClearCompletedButton={true}
              onClearCompleted={clearCompleted}
            />
          }
        />
        <Route
          path="/upcoming"
          element={
            <UpcomingPage
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onEditTask={editTask}
              onClearOverdue={clearOverdue}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  )
}
