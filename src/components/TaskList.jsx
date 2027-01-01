import Task from './Task'

function TaskList({
  tasks = [],
  onToggle,
  onDelete,
  onOpenEditing,
  onChange,
  onKeyDown,
}) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          {...task}
          onToggle={onToggle}
          onDelete={onDelete}
          onOpenEditing={onOpenEditing}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
      ))}
    </ul>
  )
}

export default TaskList
