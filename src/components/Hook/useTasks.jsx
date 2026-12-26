import { useState, useEffect } from 'react'

export function useTasks() {
  const [tasks, setTasks] = useState([])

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
      })
  }, [])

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

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
    openEditing,
    handleChange,
    handleKeyDown,
  }
}
