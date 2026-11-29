import { formatDistanceToNow } from 'date-fns'

function Task({ description, editing = false, completed = false, created }) {
    let className = ''
    if (completed) className = 'completed'
    if (editing) className = 'editing'

    return (
        <li className={className}>
            <div className="view">
                <input className="toggle" type="checkbox" />
                <label>
                    <span className="description">{description}</span>
                    <span className="created">
                        created {formatDistanceToNow(created, { 
                                addSuffix: true 
                            })}
                    </span>
                </label>
                <button className="icon icon-edit"></button>
                <button className="icon icon-destroy"></button>
            </div>

            {editing && <input type="text" className="edit" value={description} />}
        </li> 
    )
}

export default Task