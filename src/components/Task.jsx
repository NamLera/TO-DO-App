import { formatDistanceToNow } from 'date-fns'

function Task({
  id,
  description,
  editing = false,
  completed = false,
  created,

  onToggle,
  onDelete,
  onOpenEditing,
  onChange,
  onKeyDown,
}) {
  let className = ''
  if (completed) className = 'completed'
  if (editing) className = 'editing'

  return (
    <li className={className}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          onChange={() => onToggle(id)}
          checked={completed}
        />

        <label>
          <span className="description">{description}</span>
          <span className="created">
            created{' '}
            {formatDistanceToNow(created, {
              includeSeconds: true,
              addSuffix: true,
            })}
          </span>
        </label>

        <button
          className="icon icon-edit"
          onClick={() => onOpenEditing(id)}
        ></button>
        <button
          className="icon icon-destroy"
          onClick={() => onDelete(id)}
        ></button>
      </div>

      {editing && (
        <input
          type="text"
          className="edit"
          value={description}
          onChange={(e) => onChange(e, id)}
          onKeyDown={(event) => onKeyDown(event, id)}
        />
      )}
    </li>
  )
}

export default Task
