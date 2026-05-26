import React, { useState } from 'react';

const TodoApp = () => {
  const [textoTask, setTextoTask] = useState('');
  const [tareas, setTareas] = useState([]);
  const addTask = (e) => {
    e.preventDefault();
    if (!textoTask.trim()) return;

    const nuevaTarea = {
      id: Date.now(),
      texto: textoTask,
      completed: false
    };

    setTareas([...tareas, nuevaTarea]);
    setTextoTask('');
  };
  const toggleCompletedTask = (id) => {
    setTareas(
      tareas.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const deleteTask = (id) => {
    setTareas(tareas.filter(task => task.id !== id));
  };
  const tareasPendientes = tareas.filter(task => !task.completed).length;

  return (
    <div className="todo-container">
      <h3>Aplicación de Tareas</h3>

      {}
      <form onSubmit={addTask} className="todo-form">
        <input
          type="text"
          value={textoTask}
          onChange={(e) => setTextoTask(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button type="submit">Agregar</button>
      </form>

      {}
      <p className="todo-contador">Tareas pendientes: {tareasPendientes}</p>

      {}
      {tareas.length === 0 ? (
        <p className="no-tasks-msg">No hay tareas</p>
      ) : (
        <ul className="todo-list">
          {tareas.map(task => (
            <li key={task.id} className="todo-item">
              {/* (g) Texto de la tarea con tachado condicional si está completada */}
              <span
                onClick={() => toggleCompletedTask(task.id)}
                className="todo-text"
                style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
              >
                {task.texto}
              </span>
              <button onClick={() => deleteTask(task.id)} className="btn-delete">
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoApp;