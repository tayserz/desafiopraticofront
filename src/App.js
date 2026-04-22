import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'https://desafiopratico-api.onrender.com';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/tasks`);
      setTasks(res.data);
    } catch {
      setError('Erro ao carregar tarefas');
    }
    setLoading(false);
  };

  const createTask = async () => {
    if (!title) return setError('Título é obrigatório');
    try {
      await axios.post(`${API}/tasks`, { title, category, status: 'pendente' });
      setTitle('');
      setCategory('');
      setError('');
      loadTasks();
    } catch {
      setError('Erro ao criar tarefa');
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Deseja deletar esta tarefa?')) return;
    try {
      await axios.delete(`${API}/tasks/${id}`);
      loadTasks();
    } catch {
      setError('Erro ao deletar tarefa');
    }
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = async (id) => {
    try {
      await axios.patch(`${API}/tasks/${id}`, { title: editTitle });
      setEditId(null);
      loadTasks();
    } catch {
      setError('Erro ao editar tarefa');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'Arial' }}>
      <h1>Lista de Tarefas</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ marginBottom: '20px' }}>
        <input
          placeholder="Título da tarefa"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ padding: '8px', marginRight: '8px', width: '250px' }}
        />
        <input
          placeholder="Categoria"
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '8px', marginRight: '8px', width: '150px' }}
        />
        <button onClick={createTask} style={{ padding: '8px 16px' }}>
          Adicionar
        </button>
      </div>

      {loading ? <p>Carregando...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Título</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Categoria</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '8px' }}>
                  {editId === task.id ? (
                    <input
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      style={{ padding: '4px' }}
                    />
                  ) : task.title}
                </td>
                <td style={{ padding: '8px' }}>{task.category}</td>
                <td style={{ padding: '8px' }}>{task.status}</td>
                <td style={{ padding: '8px' }}>
                  {editId === task.id ? (
                    <button onClick={() => saveEdit(task.id)} style={{ marginRight: '4px' }}>Salvar</button>
                  ) : (
                    <button onClick={() => startEdit(task)} style={{ marginRight: '4px' }}>Editar</button>
                  )}
                  <button onClick={() => deleteTask(task.id)} style={{ color: 'red' }}>Deletar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;