import { formatDistanceToNow } from 'date-fns'
import { useState } from 'react'

function Task({ id,description, editing = false, completed = false, created, onToggle, onDelete, onOpenEditing, onSave }) {
    const [text, setText] = useState(description)

    let className = ''
    if (completed) className = 'completed'
    if (editing) className = 'editing'

    const handleChange = (e) => {
        if (e.key === 'Enter') {
            onSave(id, text)
        }
    }

    return (
        <li className={className}>
            <div className="view">
                <input className="toggle" type="checkbox" onChange={() => onToggle(id)} checked={completed} />
                <label>
                    <span className="description">{description}</span>
                    <span className="created">
                        created {formatDistanceToNow(created, { 
                                addSuffix: true 
                            })}
                    </span>
                </label>
                <button className="icon icon-edit" onClick={() => onOpenEditing(id)}></button>
                <button className="icon icon-destroy" onClick={() => onDelete(id)}></button>
            </div>

            {editing && <input type="text" className="edit" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={handleChange} />}
        </li> 
    )
}

export default Task