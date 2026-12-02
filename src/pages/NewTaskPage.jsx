
import { useNavigate } from "react-router-dom";
import { tasksApi } from "../api/client";
import TaskForm from "../components/TaskForm";

function NewTaskPage() {
  const navigate = useNavigate();

  async function handleAddTask(task) {
    try {
      await tasksApi.create(task);

      alert("Task created successfully!");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  }

  return (
    <div className="new-task-container">
      <TaskForm onAddTask={handleAddTask} />
    </div>
  );
}

export default NewTaskPage;

