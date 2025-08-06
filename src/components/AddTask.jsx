import React from "react";
import "../App.css";
const AddTask = ({ tasklist, setTasklist, task, setTask }) => {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.id) {
      const updatedTasklist = tasklist.map((t) =>
        t.id === task.id
          ? {
              ...t,
              name: task.name,
              time: `${new Date().toLocaleTimeString()} ${new Date().toLocaleDateString()}`,
            }
          : t
      );
      setTasklist(updatedTasklist);
    } else {
      const date = new Date();
      const newTask = {
        id: date.getTime(),
        name: e.target.task.value,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
      };

      setTasklist([...tasklist, newTask]);
    }

    setTask({ name: "" });
  };
  return (
    <section className="addTask">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="task"
          autoComplete="off"
          placeholder="add task"
          maxLength={25}
          value={task.name}
          onChange={(e) => setTask({ ...task, name: e.target.value })}
          required
        />
        <button>{task.id ? "Update" : "Add"}</button>
      </form>
    </section>
  );
};

export default AddTask;
