import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getTodos() {
      const response = await fetch("https://dummyjson.com/todos");
      const todojson = await response.json();
      setLoading(false);
      setTodos(todojson.todos);
    }
    getTodos();
  }, []);

  function LoadingComp() {
    const [count, setCount] = useState(0);
    useEffect(() => {
      const id = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);

      return () => {
        clearInterval(id);
      };
    }, []);
    return <div> {count} second(s) elapsed </div>;
  }
  function TodoList({ todos }) {
    return (
      <div>
        {!loading ? (
          todos.map((todo) => {
            return (
              <TodoComp
                key={todo.id}
                id={todo.id}
                todo={todo.todo}
                completed={todo.completed}
                userId={todo.userId}
              />
            );
          })
        ) : (
          <LoadingComp />
        )}
      </div>
    );
  }
  function TodoComp({ id, todo, completed, userId }) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "white",
          color: "black",

          height: 150,
          borderRadius: 15,
          border: "3px solid grey",
          margin: 20,
        }}
      >
        <h1> ID : {id ? id : "0"} </h1>
        <p> Task : {todo ?? "undefined"} </p>
        <p> status : {completed ? "completed" : "pending"} </p>
        <p> UserID : {userId} </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div>
        <h1>TO DO</h1>
        <TodoList todos={todos} />
      </div>
    </div>
  );
}

export default App;
