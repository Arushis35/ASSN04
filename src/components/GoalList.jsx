import GoalItem from './GoalItem'
import './GoalList.css'

function GoalList({ goals, onMarkDone, onDelete }) {
  return (
    <div className="goal-list">
      {goals.length === 0 ? (
        <p className="no-goals">No goals yet. Add one to get started!</p>
      ) : (
        <ul className="goals-ul">
          {goals.map(goal => (
            <GoalItem
              key={goal.id}
              goal={goal}
              onMarkDone={onMarkDone}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default GoalList
