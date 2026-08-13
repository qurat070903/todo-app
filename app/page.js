"use client";

import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Load saved tasks
  useEffect(() => {
    const savedTasks = localStorage.getItem("todo-tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    const savedTheme = localStorage.getItem("todo-theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save theme
  useEffect(() => {
    localStorage.setItem(
      "todo-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Add task
  function addTask() {
    const cleanTask = task.trim();

    if (cleanTask === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: cleanTask,
      completed: false,
    };

    setTasks((oldTasks) => [newTask, ...oldTasks]);
    setTask("");
  }

  // Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      addTask();
    }
  }

  // Complete / Uncomplete
  function toggleTask(id) {
    setTasks((oldTasks) =>
      oldTasks.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item
      )
    );
  }

  // Delete
  function deleteTask(id) {
    setTasks((oldTasks) =>
      oldTasks.filter((item) => item.id !== id)
    );
  }

  // Start editing
  function startEditing(item) {
    setEditingId(item.id);
    setEditingText(item.title);
  }

  // Save edit
  function saveEdit(id) {
    const cleanText = editingText.trim();

    if (cleanText === "") {
      return;
    }

    setTasks((oldTasks) =>
      oldTasks.map((item) =>
        item.id === id
          ? {
              ...item,
              title: cleanText,
            }
          : item
      )
    );

    setEditingId(null);
    setEditingText("");
  }

  // Cancel editing
  function cancelEdit() {
    setEditingId(null);
    setEditingText("");
  }

  // Clear completed
  function clearCompleted() {
    setTasks((oldTasks) =>
      oldTasks.filter((item) => !item.completed)
    );
  }

  // Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const activeTasks = totalTasks - completedTasks;

  // Search + filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      let matchesFilter = true;

      if (filter === "active") {
        matchesFilter = !item.completed;
      }

      if (filter === "completed") {
        matchesFilter = item.completed;
      }

      return matchesSearch && matchesFilter;
    });
  }, [tasks, filter, search]);

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-5xl px-5 py-10">

        {/* HEADER */}
        <header className="mb-8 flex items-start justify-between">

          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">
              
            </p>

            <h1 className="text-4xl font-extrabold md:text-5xl">
              My To-Do List
            </h1>

            <p
              className={`mt-2 ${
                darkMode
                  ? "text-slate-400"
                  : "text-slate-500"
              }`}
            >
              Organize your day. Get things done.
            </p>
          </div>

          {/* DARK MODE */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl shadow transition hover:scale-105 ${
              darkMode
                ? "bg-slate-800"
                : "bg-white"
            }`}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </header>

        {/* STATISTICS */}
        <section className="mb-6 grid grid-cols-3 gap-3">

          <div
            className={`rounded-2xl border p-5 shadow-sm ${
              darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-sm text-slate-400">
              Total
            </p>

            <p className="mt-1 text-3xl font-bold">
              {totalTasks}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-5 shadow-sm ${
              darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-sm text-slate-400">
              Active
            </p>

            <p className="mt-1 text-3xl font-bold text-blue-500">
              {activeTasks}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-5 shadow-sm ${
              darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-sm text-slate-400">
              Completed
            </p>

            <p className="mt-1 text-3xl font-bold text-green-500">
              {completedTasks}
            </p>
          </div>

        </section>

        {/* ADD TASK */}
        <section
          className={`mb-6 rounded-3xl border p-5 shadow-sm ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What do you need to do?"
              className={`flex-1 rounded-2xl border px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode
                  ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            />

            <button
              type="button"
              onClick={addTask}
              className="rounded-2xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg transition hover:bg-blue-700 active:scale-95"
            >
              + Add Task
            </button>

          </div>

          <p className="mt-3 text-xs text-slate-400">
            Press Enter to add a task quickly.
          </p>

        </section>

        {/* SEARCH + FILTER */}
        <section className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          {/* SEARCH */}
          <div className="relative md:w-80">

            <span className="absolute left-4 top-3.5">
              🔍
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className={`w-full rounded-2xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-white"
                  : "border-slate-200 bg-white"
              }`}
            />

          </div>

          {/* FILTERS */}
          <div
            className={`flex rounded-2xl p-1 ${
              darkMode
                ? "bg-slate-900"
                : "bg-white shadow-sm"
            }`}
          >

            {["all", "active", "completed"].map(
              (filterName) => (
                <button
                  key={filterName}
                  onClick={() =>
                    setFilter(filterName)
                  }
                  className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize transition ${
                    filter === filterName
                      ? "bg-blue-600 text-white"
                      : darkMode
                      ? "text-slate-400 hover:text-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {filterName}
                </button>
              )
            )}

          </div>

        </section>

        {/* TASK LIST */}
        <section className="space-y-3">

          {filteredTasks.length === 0 ? (

            <div
              className={`rounded-3xl border py-16 text-center ${
                darkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >

              <div className="mb-4 text-5xl">
                {search ? "🔍" : "📝"}
              </div>

              <h2 className="text-xl font-bold">
                {search
                  ? "No tasks found"
                  : "No tasks yet"}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {search
                  ? "Try another search."
                  : "Add your first task above."}
              </p>

            </div>

          ) : (

            filteredTasks.map((item) => (

              <div
                key={item.id}
                className={`flex items-center gap-4 rounded-2xl border p-4 shadow-sm transition hover:shadow-md ${
                  darkMode
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white"
                }`}
              >

                {/* CHECKBOX */}
                <button
                  type="button"
                  onClick={() =>
                    toggleTask(item.id)
                  }
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${
                    item.completed
                      ? "border-green-500 bg-green-500 text-white"
                      : darkMode
                      ? "border-slate-600 hover:border-blue-500"
                      : "border-slate-300 hover:border-blue-500"
                  }`}
                >
                  {item.completed && "✓"}
                </button>

                {/* TASK TEXT */}
                <div className="min-w-0 flex-1">

                  {editingId === item.id ? (

                    <input
                      autoFocus
                      type="text"
                      value={editingText}
                      onChange={(e) =>
                        setEditingText(e.target.value)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          saveEdit(item.id);
                        }

                        if (e.key === "Escape") {
                          cancelEdit();
                        }
                      }}
                      className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
                        darkMode
                          ? "border-slate-700 bg-slate-800 text-white"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    />

                  ) : (

                    <p
                      className={`break-words font-medium ${
                        item.completed
                          ? "text-slate-400 line-through"
                          : ""
                      }`}
                    >
                      {item.title}
                    </p>

                  )}

                  <p className="mt-1 text-xs text-slate-400">
                    {item.completed
                      ? "Completed"
                      : "In progress"}
                  </p>

                </div>

                {/* BUTTONS */}
                <div className="flex shrink-0 gap-2">

                  {editingId === item.id ? (

                    <>
                      <button
                        type="button"
                        onClick={() =>
                          saveEdit(item.id)
                        }
                        className="rounded-xl bg-green-500 px-3 py-2 text-sm font-semibold text-white hover:bg-green-600"
                      >
                        Save
                      </button>

                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="rounded-xl bg-gray-200 px-3 py-2 text-sm text-gray-700"
                      >
                        Cancel
                      </button>
                    </>

                  ) : (

                    <button
                      type="button"
                      onClick={() =>
                        startEditing(item)
                      }
                      className={`rounded-xl px-3 py-2 text-sm ${
                        darkMode
                          ? "bg-slate-800"
                          : "bg-slate-100"
                      }`}
                    >
                      ✏️
                    </button>

                  )}

                  <button
                    type="button"
                    onClick={() =>
                      deleteTask(item.id)
                    }
                    className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-500 hover:bg-red-100"
                  >
                    🗑️
                  </button>

                </div>

              </div>

            ))

          )}

        </section>

        {/* FOOTER */}
        {tasks.length > 0 && (

          <footer
            className={`mt-6 flex flex-col gap-3 border-t pt-5 text-sm sm:flex-row sm:items-center sm:justify-between ${
              darkMode
                ? "border-slate-800"
                : "border-slate-200"
            }`}
          >

            <p className="text-slate-400">
              {activeTasks} task
              {activeTasks !== 1 ? "s" : ""} remaining
            </p>

            {completedTasks > 0 && (

              <button
                type="button"
                onClick={clearCompleted}
                className="font-semibold text-red-500 hover:text-red-600"
              >
                Clear completed
              </button>

            )}

          </footer>

        )}

      </div>
    </main>
  );
}