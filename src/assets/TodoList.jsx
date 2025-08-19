
import React, { useState } from 'react';
import Task from './Task';
import './toDoList.css';

const ToDoList = () => {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Task 1', description: ' Description task 1', completed: false },
        { id: 2, title: 'Task 2', description: ' Description task 2', completed: true }
    ]);

    const [newTodo, setNewTodo] = useState({ title: '', description: '' });

    const addTask = () => {
     
        const newTask = {
            id: tasks.length ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
            title: newTodo.title,
            description: newTodo.description,
            completed: false
        };

        setTasks([...tasks, newTask]);
        setNewTodo({ title: '', description: '' });
    };

    const ChangeInput = (e) => {
        const { name, value } = e.target;
        setNewTodo({ ...newTodo, [name]: value });
    };

    const toggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;

    return (
        <div className='todo-container'>
            <div className='status'>
                {totalTasks === 0 ? (
                    <p>No tasks yet, start by adding one!</p>
                ) : (
                    <p>You have {totalTasks} tasks, {completedTasks} completed</p>
                )}
            </div>

            <div className='input-group'>
                <input
                    className='input'
                    name="title"
                    value={newTodo.title}
                    onChange={ChangeInput}
                    type="text"
                    placeholder="Task title"
                />
                <input
                    className='input'
                    name="description"
                    value={newTodo.description}
                    onChange={ChangeInput}
                    type="text"
                    placeholder="Task description"
                />
                <button className='button' onClick={addTask}>Add Task</button>
            </div>

            <ul>
                {tasks.map((task) => (
                    <Task
                        key={task.id}
                        task={task}
                        toggleComplete={toggleComplete}
                    />
                ))}
            </ul>
        </div>
    );
};

export default ToDoList;