import NewTaskForm from './NewTaskForm'
import TaskList from './TaskList'
import Footer from './Footer'
import { useState } from 'react'

const initialTasks = [
  {
    id: 1,
    description: 'Completed task',
    editing: false,
    completed: true,
    created: new Date(Date.now() - 17 * 60 * 1000),
  },
  {
    id: 2,
    description: 'Editing task',
    editing: false,
    completed: false,
    created: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: 3,
    description: 'Active task',
    editing: false,
    completed: false,
    created: new Date(Date.now() - 5 * 60 * 1000),
  },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)

  //менять состояние задачи с активной на выполненную.
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, completed: !task.completed }
        }
        return task
      }),
    )
  }

  // удалять задачу из списка.
  const deleteTask = (idToREmove) => {
    setTasks(tasks.filter((task) => task.id !== idToREmove))
  }

  // открывать задачу на редактирование.
  const openEditing = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, editing: true }
        }
        return task
      }),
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

  // скрывать поле по Enter.
  const handleKeyDown = (event, id) => {
    if (event.key === 'Enter') {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, editing: false } : task,
        ),
      )
    }
  }

  const activeCount = tasks.filter((task) => !task.completed).length

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm />
      </header>

      <section className="main">
        {/* // отображать список задач. */}
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onOpenEditing={openEditing}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        <Footer activeCount={activeCount} />
      </section>
    </section>
  )
}

export default App
