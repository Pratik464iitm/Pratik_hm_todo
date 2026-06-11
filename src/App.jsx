import './App.css'
import { useState, useEffect } from "react";

function App() {

  const [input, setInput] = useState('');

  const [todos, setTodos] = useState(() => {

    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      return JSON.parse(savedTodos);
    }

    return [];
  });

  function handleChange(event) {
    setInput(event.target.value);
  }

  function handleClick() {

    if (input.trim() === '') {
      return;
    }

    setTodos([...todos, input]);
    setInput('');
  }

  function handleToDelete(indexToDelete) {

    const updatedTodos = todos.filter((todo, index) => {
      return index !== indexToDelete;
    });

    setTodos(updatedTodos);
  }

  function handleKeyDown(event) {

    if (event.key === "Enter") {
      handleClick();
    }
  }

  useEffect(() => {

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

  }, [todos]);

  return (
  <div className="container">

    <h1>TODO App</h1>

    <div className="input-section">

      <input
        type="text"
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Enter a task..."
      />

      <button onClick={handleClick}>
        Add
      </button>

    </div>

    {
      todos.map((todo, index) => {
        return (
          <div className="todo-item" key={index}>

            <p>{todo}</p>

            <button onClick={() => handleToDelete(index)}>
              Delete
            </button>

          </div>
        )
      })
    }

  </div>
)
}

export default App;