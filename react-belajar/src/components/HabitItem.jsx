function HabitItem({ 
  habit, 
  isEditing, 
  editValue, 
  setEditValue, 
  onToggle, 
  onEditStart, 
  onEditSave, 
  onEditCancel, 
  onDelete 
}) {
  return (
    <div className={`habit-item ${habit.completed ? 'done' : ''}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input 
            type="text" 
            aria-label="Edit habit"
            value={editValue} 
            onChange={(e) => setEditValue(e.target.value)}
            autoFocus
          />
          <button onClick={() => onEditSave(habit.id)} className="save-btn">Save</button>
          <button onClick={onEditCancel} className="cancel-btn">Cancel</button>
        </div>
      ) : (
        <>
          <div
            className="habit-content"
            role="checkbox"
            aria-checked={habit.completed}
            tabIndex={0}
            onClick={() => onToggle(habit.id)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                onToggle(habit.id);
              }
            }}
          >
            <div className="checkbox" aria-hidden="true">{habit.completed ? '✓' : ''}</div>
            <span>{habit.text}</span>
          </div>
          
          <div className="habit-actions">
            <div className={`streak-indicator ${(habit.streak || 0) > 0 ? 'active' : ''}`} title={`${habit.streak || 0} day streak`}>
              <span className="streak-number">{habit.streak || 0}</span>
              <span className="streak-label">days</span>
            </div>
            <button onClick={() => onEditStart(habit)} className="edit-btn" aria-label={`Edit ${habit.text}`}>Edit</button>
            <button onClick={() => onDelete(habit.id)} className="delete-btn" aria-label={`Delete ${habit.text}`}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default HabitItem;
