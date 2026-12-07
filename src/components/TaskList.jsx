import Task from "./Task"

function TaskList({ tasks, onToggle, onDelete, onOpenEditing, onSave }) {
    return (
        <ul className="todo-list">
            {tasks.map((task) => (
                <Task key={task.id} {...task}  onToggle={onToggle} onDelete={onDelete} onOpenEditing={onOpenEditing} onSave={onSave} />
            ))}
        </ul>
    )
}

export default TaskList