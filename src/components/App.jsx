import NewTaskForm from './NewTaskForm'
import TaskList from './TaskList'
import Footer from './Footer'
import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'

function App() {
  const [filter, setFilter] = useState('all')
  const { tasks, setTasks } = useTasks()

  const addTask = (description) => {
    const newTask = {
      id: Date.now(),
      description,
      editing: false,
      completed: false,
      created: new Date(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  //менять состояние задачи с активной на выполненную.
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  // удалять задачу из списка (крестик).
  const deleteTask = (idToRemove) => {
    setTasks((prev) => prev.filter((task) => task.id !== idToRemove))
  }
  // удалять все выполненные задачи (кнопка Clear completed).
  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }

  // открывать задачу на редактирование.
  const openEditing = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, editing: true, previousDescription: task.description }
          : task,
      ),
    )
  }

  // сохранять изменения в задаче после редактирования.
  const handleChange = (event, id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, description: event.target.value } : task,
      ),
    )
  }

  // скрывать поле по Enter. Если ввели пустую строку или пробелы, вернуть прежнее название.
  const handleKeyDown = (event, id) => {
    if (event.key === 'Enter') {
      setTasks((prevTasks) =>
        prevTasks.map((task) => {
          if (task.id !== id) return task
          const description =
            task.description.trim() || task.previousDescription
          return { ...task, description, editing: false }
        }),
      )
    }
  }

  //Счётчик activeCount считается(невыполненные задачи) по полному списку tasks
  const activeCount = tasks.filter((task) => !task.completed).length

  //visibleTasks - видимые задачи список для показа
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
