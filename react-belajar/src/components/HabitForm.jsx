function HabitForm({ inputValue, setInputValue, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="habit-form">
      <input 
        type="text" 
        aria-label="New habit"
        placeholder="What do you want to learn today?" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">Add</button>
    </form>
  );
}

export default HabitForm;
