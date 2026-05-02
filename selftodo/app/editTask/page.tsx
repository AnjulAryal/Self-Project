"use client";
import { title } from "process";
import { useEffect, useState } from "react";
export default function editTask() {
    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");
    useEffect(() => {
        fetchTasks();
    }, [])
    const fetchTasks = async () => {
        const res = await fetch("/api/todo");
        const data = await res.json();
        setTasks(data);
    }
    const startEdit = (task) => {
        setEditId(task._id);
        setEditText(task.title)
    }
    const saveEdit = async (id) => {
        const res = await fetch(`/api/todo/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: editText })
        })
        const updatedTask = await res.json();
        setTasks((prev) =>
            prev.map((task) =>
                task._id == id ? updatedTask : task
            )
        );
        setEditId(null);
        setEditText("");
    }
    return (
        <div>
            <h1 className="p-5 font-bold ">Edit Task</h1>
            {
                tasks.map((task, index) => {
                    return (
                        <div className="flex justify-between p-5 gap-2 ">
                            <div key={index} className=" bg-gray-200 p-5 rounded-sm flex-1">
                                {editId === task._id ? (
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        className="w-full p-3"
                                    />
                                ) : (
                                    <span>
                                        {task.title}
                                    </span>
                                )
                                }
                            </div>
                            {
                                editId === task._id ? (
                                    <button className="bg-green-400 px-10 py-2 cursor-pointer rounded-sm" onClick={() => saveEdit(task._id)}>Save</button>
                                ) : (
                                    <button className="bg-yellow-400 px-10 py-2 cursor-pointer rounded-sm" onClick={() => startEdit(task)}>Edit</button>
                                )
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}