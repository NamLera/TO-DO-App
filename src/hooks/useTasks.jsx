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

  return {
    tasks,
    setTasks,
  }
}
