import { useState } from 'react';
import './App.css';
import { useAppDispatch, useAppSelector } from './hooks';
import { addTodo, completedTodo, deleteCompletedTodo, deleteTodo, toggleTodo } from './features/todo/todoSlice';
import { changeTheme } from './features/theme.Slice';
import { TiTick } from 'react-icons/ti';
import toast, { Toaster } from 'react-hot-toast';
import { FaTrash } from 'react-icons/fa';
import { changeValue } from './features/filterSlice';

const App: React.FC = () => {

  const [task, setTask] = useState<string>('');
  const todos = useAppSelector((state) => state.todo.list);
  const completedTodos = useAppSelector((state) => state.todo.done);
  const theme = useAppSelector((state) => state.theme.mode);
  const filter = useAppSelector((state) => state.filter.value);
  const dispatch = useAppDispatch();
  console.log(filter);

  return (
    <div className={`relative text-center pb-5 min-h-[100vh] h-fit m-auto ${theme === 'light' ? 'bg-white' : 'bg-black'} transition-colors`}>

      <Toaster />

      <nav className={`h-[5rem] bg-black text-white flex items-center justify-between px-[2rem] mb-5 ${theme === 'light' ? 'bg-black' : 'bg-white'}`}>
        <div className='flex gap-5 items-center justify-around'>
          <button onClick={() => {
            dispatch(changeValue('all'));
            toast(`${completedTodos.length} completed out of ${todos.length + completedTodos.length} tasks`);
          }
          } className={`cursor-pointer border px-3 py-2 rounded-lg ${theme === 'light' ? 'text-white border-yellow-200 hover:bg-yellow-200 hover:text-black' : 'text-black border-amber-500 hover:bg-amber-500 hover:text-white'}`}>All Task</button>
          <button onClick={() => {
            dispatch(changeValue('completed'));
            toast(`${completedTodos.length} completed out of ${todos.length + completedTodos.length} tasks`);
          }
          } className={`cursor-pointer border px-3 py-2 rounded-lg ${theme === 'light' ? 'text-white border-green-500 hover:bg-green-500 hover:text-black' : 'text-black border-green-700 hover:bg-green-700 hover:text-white'}`}>Completed Task</button>

          <button onClick={() => dispatch(changeValue('pending'))} className={`cursor-pointer border px-3 py-2 rounded-lg ${theme === 'light' ? 'text-white border-red-400 hover:bg-red-400 hover:text-black' : 'text-black border-red-600 hover:bg-red-600 hover:text-white'}`}>Pending Task</button>
        </div>
        <button onClick={() => dispatch(changeTheme())} className={`border rounded-xl p-3 cursor-pointer transition-all ${theme === 'light' ? 'border-white text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white'}`}>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</button>
      </nav>

      <input className={`px-4 py-3 border border-gray-300 rounded-xl placeholder:text-gray-500 ${theme === 'light' ? 'text-black' : 'text-white'}`} type="text" placeholder='Enter task' value={task} onChange={(e) => setTask(e.target.value)} />

      <button
        className={`cursor-pointer ms-3 bg-green-300 p-3 border-none rounded-xl  ${theme === 'light' ? 'text-white' : 'text-black'}`}
        onClick={() => { if (task.trim()) { dispatch(addTodo(task)); setTask(''); } }}>
        Add
      </button>

      <ul className={`mt-5 mb-5 ${filter === 'pending' || filter === 'all' ? 'block' : 'hidden'}`}>
        {todos.map((todo) => (
          <li key={todo.id} className='flex items-center justify-between w-[17rem] m-auto border border-gray-300 rounded-xl p-3 mb-2'>
            <span
              className={`${theme === 'light' ? 'text-black' : 'text-white'}`}
              onClick={() => dispatch(toggleTodo(todo.id))} style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}>
              {todo.text}
            </span>

            <div className='flex items-center gap-3'>
              <button className='px-3 py-1 border border-gray-400 rounded-md'>Edit</button>

              <button className='cursor-pointer' onClick={() => {
                dispatch(completedTodo(todo.id));
                dispatch(deleteTodo(todo.id));
                toast.success("Task Completed");
              }}>
                <TiTick size={24} color='green' />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <section className={`${completedTodos.length > 0 ? 'block' : 'hidden'}`}>
        <h2 className={`mt-5 font-bold text-[2rem] flex justify-items-start ps-[2rem] ${theme === 'light' ? 'text-black' : 'text-white'} ${filter === 'completed' || filter === 'all' ? 'flex' : 'hidden'}`}>Completed Task</h2>
        <ul className={`mt-5 gap-4 flex-wrap items-center justify-around ${filter === 'completed' || filter === 'all' ? 'flex' : 'hidden'}`}>
          {completedTodos.map((t) => (
            <li key={t.id} className={`p-3 w-[17rem] border border-green-400 rounded-xl flex items-center justify-between ${theme === 'light' ? 'text-black' : 'text-white'}`}>{t.text} <FaTrash onClick={() => dispatch(deleteCompletedTodo(t.id))} className='cursor-pointer text-red-500' /></li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App
