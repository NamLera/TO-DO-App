import NewTaskForm from './NewTaskForm'
import TaskList from './TaskList'
import Footer from './Footer'

function App(){
  const tasks = [
    { id: 1, description: "Completed task", editing: false, completed: true, created: new Date(Date.now() - 17 * 60 * 1000) },
    { id: 2, description: "Editing task", editing: true, completed: false, created: new Date(Date.now() - 5 * 60 * 1000) },
    { id: 3, description: "Active task", editing: false, completed: false, created: new Date(Date.now() - 5 * 60 * 1000) }, 
  ]

  const activeCount = tasks.filter((task) => !task.completed).length

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm />
      </header>

      <section className="main">
        <TaskList tasks={tasks} />

        <Footer activeCount={activeCount} />
      </section>
    </section>
  )
}

export default App