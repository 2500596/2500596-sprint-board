
import { useEffect, useState } from "react";
import { tasksApi } from "../api/client";
import TaskCard from "../components/TaskCard";

function BoardPage() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Load tasks from fake API
  async function loadTasks() {
    try {
      setLoading(true);
      const data = await tasksApi.list();
      setTasks(data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  // Search tasks by title
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="board-container">
      <h1>My Sprint Board</h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <div className="board">

          <div className="column">
            <h2>To Do</h2>
            {filteredTasks
              .filter((task) => task.status === "todo")
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
          </div>

          <div className="column">
            <h2>Doing</h2>
            {filteredTasks
              .filter((task) => task.status === "doing")
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
          </div>

          <div className="column">
            <h2>Done</h2>
            {filteredTasks
              .filter((task) => task.status === "done")
              .map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
          </div>

        </div>
      )}

      {!loading && filteredTasks.length === 0 && (
        <p>No tasks match</p>
      )}
    </div>
  );
}

export default BoardPage;
