import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetch("https://mern-todo-app-h1i5.onrender.com/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  const addTask = () => {
    if (!input.trim()) return;

    fetch("https://mern-todo-app-h1i5.onrender.com/tasks"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: input, completed: false }),
    })
      .then((res) => res.json())
      .then((newTask) => {
        setTasks([...tasks, newTask]);
        setInput("");
      });
  };

  const deleteTask = (id) => {
    fetch(`https://mern-todo-app-h1i5.onrender.com/tasks/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTasks(tasks.filter((task) => task._id !== id));
    });
  };

  const editTask = (task) => {
    const newText = prompt("Edit task:", task.text);
    if (!newText) return;

    fetch(`https://mern-todo-app-h1i5.onrender.com/tasks/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: newText }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
      });
  };

  const toggleComplete = (task) => {
    fetch(`http://https://mern-todo-app-h1i5.onrender.com/tasks/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
      });
  };

  return (
    <div className="app">
      <h1>To-Do App</h1>

      <input
        className="input-box"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />

      <button className="add-btn" onClick={addTask}>
        Add
      </button>

      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-item" key={task._id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task)}
            />

            <span className={`task-text ${task.completed ? "completed" : ""}`}>
              {task.text}
            </span>

            <button className="btn edit-btn" onClick={() => editTask(task)}>
              Edit
            </button>

            <button className="btn delete-btn" onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;