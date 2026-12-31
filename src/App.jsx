import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  function addTask() {
    if (input.trim() === '') return

    const newTask = {
      id: Date.now(),
      title: input,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setInput('')
  }

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }

      return task
    })

    setTasks(updatedTasks)
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id)

    setTasks(updatedTasks)
  }

  return (
    <div className="app">
      <h1>My Todo List</h1>

      <div className="todo-form">
        <input
          type="text"
          placeholder="Masukkan task..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="todo-list">
        {tasks.map((task) => (
          <div className="todo-item" key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            <span>
              {task.completed ? <s>{task.title}</s> : task.title}
            </span>

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App