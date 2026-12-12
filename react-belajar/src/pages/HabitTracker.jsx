import { useState, useEffect } from 'react';
import HabitForm from '../components/HabitForm';
import HabitItem from '../components/HabitItem';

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
    const newHabit = { 
      id: Date.now(), 
      text: inputValue, 
      completed: false,
      streak: 0,
      lastCompletedDate: null
    };
    setHabits([...habits, newHabit]);
    setInputValue("");
  };

  const toggleHabit = (id) => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(new Date(today).getTime() - 86400000).toISOString().split('T')[0];

    setHabits(habits.map(habit => {
      if (habit.id !== id) return habit;

      // Kalau user mau UNCHECK habit
      if (habit.completed) {
        // Sesuai PRD: uncheck hanya membatalkan status, streak tidak dikurangi otomatis (untuk menghindari eksploitasi)
        return { ...habit, completed: false };
      }

      // Kalau user mau CHECK habit
      let newStreak = habit.streak || 0;
      const lastDate = habit.lastCompletedDate;

      if (!lastDate) {
        // Skenario 1: Baru pertama kali
        newStreak = 1;
      } else if (lastDate === today) {
        // Skenario 2: Udah nyentang hari ini (tidak mungkin kejadian di sini, tapi jaga-jaga)
        // Biarkan streak tetap sama (no-op)
      } else if (lastDate === yesterday) {
        // Skenario 3: Lanjut kemarin
        newStreak = habit.streak + 1;
      } else {
        // Skenario 4: Bolong (lebih dari 1 hari lalu)
        newStreak = 1;
      }

      return { 
        ...habit, 
        completed: true, 
        streak: newStreak, 
        lastCompletedDate: today 
      };
    }));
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
        <HabitForm 
          inputValue={inputValue} 
          setInputValue={setInputValue} 
          onSubmit={handleAddHabit} 
        />

        {/* LIST HABITS */}
        <div className="habit-list">
          {habits.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No habits yet. Let's start!</p>
          ) : (
            habits.map(habit => (
              <HabitItem 
                key={habit.id}
                habit={habit}
                isEditing={editId === habit.id}
                editValue={editValue}
                setEditValue={setEditValue}
                onToggle={toggleHabit}
                onEditStart={startEdit}
                onEditSave={saveEdit}
                onEditCancel={() => setEditId(null)}
                onDelete={deleteHabit}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default HabitTracker;