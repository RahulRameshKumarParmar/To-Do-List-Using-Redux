import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { removeTodo } from "../features/todo/todoSlice";

export default function Todos() {
  const todos = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch()

  return (
    <>
      <div>Todos</div>
      {todos.map((todo) => {
        <li key={todo.id}>{todo.text} <button onClick={() => dispatch(removeTodo(todo.id))}>delete</button> </li>
      })}
    </>
  )
}
