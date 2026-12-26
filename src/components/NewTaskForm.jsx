import { useState } from 'react'

function NewTaskForm({ onAdd }) {
  const [text, setText] = useState('')

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && text.trim()) {
      onAdd(text.trim())
      setText('')
    }
  }

  return (
    <input
      className="new-todo"
      //Что нужно сделать?
      placeholder="What needs to be done?"
      autoFocus
      value={text}
      // onChange записывает каждую напечатанную букву обратно.
      onChange={(e) => setText(e.target.value)}
      onKeyDown={handleKeyDown} //
    />
  )
}

export default NewTaskForm
