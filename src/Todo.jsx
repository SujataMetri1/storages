import { useState, useEffect } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    return saved? JSON.parse(saved):""
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!text) return;
    setTodos([...todos, { text, done: false }]);
    setText("");
  };

  const toggle = (index) => {
    const updated = [...todos];
    updated[index].done = !updated[index].done;
    setTodos(updated);
  };

  const remove = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={addTodo}>Add</button>

      {todos.map((t, i) => (
        <div key={i}>
          <span
            onClick={() => toggle(i)}
            style={{ textDecoration: t.done ? "line-through" : "none" }}
          >
            {t.text}
          </span>
          <button onClick={() => remove(i)}>X</button>
        </div>
      ))}
    </div>
  );
}