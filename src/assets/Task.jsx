
import React from 'react'




function Task({ task, toggleComplete }) {
    const { id, title, description, completed } = task;

    return (
        <li>
            <div>
                <span>{title}</span>
                <span>{description}</span>
               
            </div>

             <p>  {completed ? '✅ Done' : '⏳ In Progress'}</p>
            <button onClick={() => toggleComplete(id)}>
             Complete
            </button>
        </li>
    );
}



export default Task