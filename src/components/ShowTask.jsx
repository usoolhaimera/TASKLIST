import React from "react";

const ShowTask = ({ tasklist, setTasklist, task, setTask }) => {
  const handleDelete = (id) => {
    const updatedTasklist = tasklist.filter((tsk) => tsk.id !== id);
    setTasklist(updatedTasklist);
  };

  const handleEdit = (id) => {
    const taskToEdit = tasklist.find((task) => task.id === id);
    console.log("Editing task:", taskToEdit);

    setTask(taskToEdit);
  };
  return (
    <section className="showTask">
      <div className="head">
        <div>
          <span className="title">Tasks</span>
          <span className="count">{tasklist.length}</span>
        </div>
        <button className="clearAll" onClick={() => setTasklist([])}>
          Clear All
        </button>
      </div>
      <ul>
        {tasklist.map((todo) => {
          return (
            <li key={todo.id}>
              <p>
                <span className="name">{todo.name}</span>
                <span className="time">{todo.time}</span>
              </p>
              <i
                className="bi bi-pencil-square"
                onClick={() => handleEdit(todo.id)}
              ></i>
              <i
                className="bi bi-trash"
                onClick={() => handleDelete(todo.id)}
              ></i>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ShowTask;
