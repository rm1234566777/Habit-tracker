import React from "react";

function HabitList({ habits, deleteHabit, markProgress }) {
  return (
    <div>
      <h2>My Habits</h2>
      {habits.length === 0 && <p>No habits added yet.</p>}
      <ul>
        {habits.map((h) => (
          <li key={h.id}>
            {h.name} ✅ ({h.progress.length} days)
            <button onClick={() => markProgress(h.id)}>Mark Today</button>
            <button onClick={() => deleteHabit(h.id)}>Delete</button>
          </li>
    ))}
      </ul>
    </div>
  );
}

export default HabitList;
