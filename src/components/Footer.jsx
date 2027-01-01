import TasksFilter from './TasksFilter'

function Footer({
  activeCount = 0,
  onClearCompleted,
  filter = 'all',
  onFilterChange,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">{activeCount} items left</span>

      <TasksFilter filter={filter} onFilterChange={onFilterChange} />

      <button className="clear-completed" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  )
}

export default Footer
