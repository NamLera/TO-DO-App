import NewTaskForm from './NewTaskForm'
import TaskList from './TaskList'
import Footer from './Footer'
import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'

function App() {
  const [filter, setFilter] = useState('all')

  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    openEditing,
    handleChange,
    handleKeyDown,
  } = useTasks()

  //Счётчик activeCount считается по полному списку tasks
  const activeCount = tasks.filter((task) => !task.completed).length
  //visibleTasks - видимые задачи
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm onAdd={addTask} />
      </header>

      <section className="main">
        {/* // отображать список задач. */}
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onOpenEditing={openEditing}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        <Footer
          activeCount={activeCount}
          onClearCompleted={clearCompleted}
          filter={filter}
          onFilterChange={setFilter}
        />
      </section>
    </section>
  )
}

export default App
