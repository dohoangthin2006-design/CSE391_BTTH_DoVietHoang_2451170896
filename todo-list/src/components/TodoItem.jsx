function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px",
        margin: "5px 0",
        background: todo.done ? "#f0fff0" : "#fff",
        border: "1px solid #eee",
        borderRadius: "4px",
      }}
    >
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        style={{ marginRight: "10px" }}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <span
          style={{
            textDecoration: todo.done ? "line-through" : "none",
            color: todo.done ? "#999" : "#333",
          }}
        >
          {todo.text}
        </span>
        {todo.createdAt && (
          <small style={{ color: "#888", fontSize: "12px", marginTop: "4px" }}>
            {new Date(todo.createdAt).toLocaleString()}
          </small>
        )}
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        style={{
          background: "#e74c3c",
          color: "white",
          border: "none",
          padding: "4px 8px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        🗑
      </button>
    </div>
  );
}

export default TodoItem;
