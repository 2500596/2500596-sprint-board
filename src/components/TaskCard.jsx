
function TaskCard({ task }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      {/* Display assignee under the title */}
      <p className="assignee">
        Assignee: {task.assignee || "Unassigned"}
      </p>

      <span className="task-status">
        {task.status}
      </span>
    </div>
  );
}

export default TaskCard;
