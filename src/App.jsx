import { useState, useEffect, createContext, useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";


// Theme 
const ThemeContext = createContext();

const useTheme = () => useContext(ThemeContext);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const containerStyle = {
    minHeight: "100vh",
    padding: "30px",
    backgroundColor: theme === "dark" ? "#222" : "#f4f4f4",
    color: theme === "dark" ? "#fff" : "#000"
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={containerStyle}>{children}</div>
    </ThemeContext.Provider>
  );
}


// Student Card
function StudentCard({ name, roll, batch, language }) {
  return (
    <div style={{ border: "5px solid #ccc", padding: 10, marginBottom: 20 }}>

      <h3>{name}</h3>
     

      <p>Roll No: {roll}</p>
      <p>Batch: {batch}</p>
      <p>Favorite Language: {language}</p>
    </div>
  );
}

// Emoji Counter
function EmojiCounter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>😄 {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => count > 0 && setCount(count - 1)}>
        Decrease
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}

// Sign up form

function SignupForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(form);
    setForm({ name: "", email: "", password: "" });
  };


  return (


    <>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value })}
        />

        <input
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({...form, password: e.target.value })
          }
        />

        <button disabled={!form.name || !form.email || !form.password}>
          Submit
        </button>
      </form>

      {submitted && <p>Welcome: <b>{submitted.name}</b></p>}
    </>
  );
}
// todo App
function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        done: false
      }
    ]);

    setTask("");
  };
  const toggleTask = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  };
  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={{ marginTop: 20 }}>
      


      <input
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <p>Total Tasks: {todos.length}</p>
      <p>Completed: {todos.filter(t => t.done).length}</p>

      {todos.map((todo) => (
        <div key={todo.id} style={{ marginBottom: 5 }}>
          <span
            onClick={() => toggleTask(todo.id)}
            style={{
              cursor: "pointer",
              textDecoration: todo.done ? "line-through" : "none"
            }}
          >
            {todo.done ? "✅" : "⬜"} {todo.text}
          </span>

          <button
            style={{ marginLeft: 10 }}
            onClick={() => deleteTask(todo.id)}
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}


// Routing
const Home = () => <h2>Home</h2>;
const About = () => <h2>About</h2>;
const Projects = () => <h2>Projects</h2>;
const Contact = () => <h2>Contact</h2>;

// main page 
function App() {
  const { theme, setTheme } = useTheme();

  const buttonStyle = {
    backgroundColor: theme === "dark" ? "#7c6c58" : "#21f380",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    cursor: "pointer",
    marginBottom: "20px"
  };

  return (
    <Router>
      <h1>React Assignment</h1>
      <button
        style={buttonStyle}
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/projects">Projects</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <hr />

      <StudentCard
        name="Faisal"
        roll={2159}
        batch="2026"
        language="JavaScript"
      />
      <StudentCard
        name="Fayyaz"
        roll={1005}
        batch="2026"
        language="Html"
      />
      <EmojiCounter />
      <SignupForm />
      <TodoApp />
    </Router>
  );
}

// Root 
export default function Root() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}
