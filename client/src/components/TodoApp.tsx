import { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);

    setTask("");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-200">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]">
        <h1 className="text-3xl font-bold text-center mb-5 text-green-600">
          Todo App
        </h1>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 border p-3 rounded-lg outline-none"
          />

          <button
            onClick={addTask}
            className="bg-green-600 text-white px-5 rounded-lg hover:bg-green-700"
          >
            Add
          </button>
        </div>

        <ul className="mt-6 space-y-3">
          {tasks.map((item, index) => (
            <li
              key={index}
              className="bg-gray-100 p-3 rounded-lg shadow"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;