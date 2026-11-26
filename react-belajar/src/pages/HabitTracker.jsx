import { useState, useEffect } from 'react';

function HabitTracker() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('my-habits');
    let parsedHabits = saved ? JSON.parse(saved) : [];

    // --- LOGIKA RESET HARIAN ---
    const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
    const lastOpened = localStorage.getItem('my-habits-last-date');

    if (lastOpened && lastOpened !== today) {
      // Kalau beda hari, reset semua centang
      parsedHabits = parsedHabits.map(habit => ({ ...habit, completed: false }));
      localStorage.setItem('my-habits', JSON.stringify(parsedHabits));
    }

    // Simpan tanggal hari ini sebagai 'last opened'
    localStorage.setItem('my-habits-last-date', today);

    return parsedHabits;
  });

  const [inputValue, setInputValue] = useState("");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    localStorage.setItem('my-habits', JSON.stringify(habits));
  }, [habits]);

  const handleAddHabit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    const newHabit = { id: Date.now(), text: inputValue, completed: false };
    setHabits([...habits, newHabit]);
    setInputValue("");
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const clearAllHabits = () => {
    if (window.confirm("Are you sure you want to delete all habits?")) {
      setHabits([]);
    }
  };

  const startEdit = (habit) => {
    setEditId(habit.id);
    setEditValue(habit.text);
  };

  const saveEdit = (id) => {
    if (editValue.trim() === "") return;
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, text: editValue } : habit
    ));
    setEditId(null);
    setEditValue("");
  };

  return (
    <section className="habit-section" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="section-container" style={{ maxWidth: '600px' }}>
        
        {/* HEADER: Judul & Tombol Clear All */}
        <div className="habit-header">
          <div>
            <h2><span className="accent">Playground.</span> Habit Tracker</h2>
            <p className="section-desc" style={{ marginBottom: 0 }}>Track your daily habits. Data is saved locally.</p>
          </div>
          {habits.length > 0 && (
            <button onClick={clearAllHabits} className="clear-btn">Clear All</button>
          )}
        </div>

        {/* FORM INPUT */}
        <form onSubmit={handleAddHabit} className="habit-form">
          <input 
            type="text" 
            aria-label="New habit"
            placeholder="What do you want to learn today?" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Add</button>
        </form>

        {/* LIST HABITS */}
        <div className="habit-list">
          {habits.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No habits yet. Let's start!</p>
          ) : (
            habits.map(habit => (
              <div key={habit.id} className={`habit-item ${habit.completed ? 'done' : ''}`}>
                
                {editId === habit.id ? (
                  <div className="edit-mode">
                    <input 
                      type="text" 
                      aria-label="Edit habit"
                      value={editValue} 
                      onChange={(e) => setEditValue(e.target.value)}
                      autoFocus
                    />
                    <button onClick={() => saveEdit(habit.id)} className="save-btn">Save</button>
                    <button onClick={() => setEditId(null)} className="cancel-btn">Cancel</button>
                  </div>
                ) : (
                  <>
                    <div
                      className="habit-content"
                      role="checkbox"
                      aria-checked={habit.completed}
                      tabIndex={0}
                      onClick={() => toggleHabit(habit.id)}
                      onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                          e.preventDefault();
                          toggleHabit(habit.id);
                        }
                      }}
                    >
                      <div className="checkbox" aria-hidden="true">{habit.completed ? '✓' : ''}</div>
                      <span>{habit.text}</span>
                    </div>
                    
                    <div className="habit-actions">
                      <button onClick={() => startEdit(habit)} className="edit-btn" aria-label={`Edit ${habit.text}`}>Edit</button>
                      <button onClick={() => deleteHabit(habit.id)} className="delete-btn" aria-label={`Delete ${habit.text}`}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default HabitTracker;