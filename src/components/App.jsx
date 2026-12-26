import NewTaskForm from './NewTaskForm'
import TaskList from './TaskList'
import Footer from './Footer'
import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  // 3
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => response.json())
      .then((data) => {
        const loaded = data.map((item) => ({
          id: item.id,
          description: item.title,
          editing: false,
          completed: item.completed,
          created: new Date(),
        }))
        setTasks(loaded)
        // загружено
      })
    //[] в конце значит «выполнить один раз при загрузке».
  }, [])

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
