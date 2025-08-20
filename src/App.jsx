import React, { useState, useEffect } from "react";
import HabitForm from "./HabitForm";
import HabitList from "./HabitList";

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habit) => {
    setHabits([...habits, { id: Date.now(), name: habit, progress: [] }]);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const markProgress = (id) => {
    setHabits(
      habits.map((h) =>
        h.id === id
          ? { ...h, progress: [...h.progress, new Date().toLocaleDateString()] }
          : h
      )
    );
  };

  return (
    <div className="container">
      <h1>📅 Habit Tracker</h1>
      <HabitForm addHabit={addHabit} />
      <HabitList
        habits={habits}
        deleteHabit={deleteHabit}
        markProgress={markProgress}
      />
    </div>
  );
}

export default App;
