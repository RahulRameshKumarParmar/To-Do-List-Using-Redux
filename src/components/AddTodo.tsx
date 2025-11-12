import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddTodo() {

    const [input, setInput] = useState<string>("");
    const dispatch = useDispatch()

    const addToDoHandler = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(addTodo(input));

    }

  return (
    <div>AddTodo</div>
  )
}
