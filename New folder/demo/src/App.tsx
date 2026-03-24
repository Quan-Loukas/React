import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import './App.css'

function App() {
  const [count, setCount] = useState(0);

 interface Todo {
  id: number;
  text: string;
  completed: boolean; // Thêm dòng này để báo cho TS biết có thuộc tính này
 };
// Thêm cặp ngoặc vuông [] để định nghĩa đây là một mảng
const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Học useState trong React", completed: false },
    { id: 2, text: "Làm bài tập Todo List", completed: true },
  ]);
  const [inputValue, setInputValue] = useState("");

  // --- THÊM CÔNG VIỆC ---
  const addTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // --- XÓA CÔNG VIỆC ---
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // --- ĐÁNH DẤU HOÀN THÀNH (GẠCH NGANG) ---
  const toggleComplete = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'Arial', padding: '20px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', borderRadius: '10px' }}>
      <h2 style={{ textAlign: 'center' }}>📝 My Tasks</h2>

      {/* Input thêm mới */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Thêm việc cần làm..."
          style={{ flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()} // Bấm Enter để thêm
        />
        <button onClick={addTodo} style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          <Plus size={20} />
        </button>
      </div>

      {/* Danh sách Todo */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '12px',
            borderBottom: '1px solid #eee',
            backgroundColor: todo.completed ? '#f9f9f9' : 'white'
          }}>
            <div 
              onClick={() => toggleComplete(todo.id)} 
              style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', flex: 1 }}
            >
              {/* Icon thay đổi theo trạng thái completed */}
              {todo.completed ? <CheckCircle color="green" size={20} /> : <Circle color="#ccc" size={20} />}
              
              <span style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#888' : '#333',
                fontSize: '16px'
              }}>
                {todo.text}
              </span>
            </div>

            <button 
              onClick={() => deleteTodo(todo.id)}
              style={{ background: 'none', border: 'none', color: '#ff4d4f', cursor: 'pointer' }}
            >
              <Trash2 size={18} />
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p style={{ textAlign: 'center', color: '#999' }}>Hôm nay thảnh thơi quá!</p>}
    </div>
  );
}

export default App;
