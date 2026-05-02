"use client"
import { useEffect } from "react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function DeleteTask() {
    const [tasks, setTask] = useState([]);
    const fetchTask = async () => {
        const res = await fetch("/api/todo");
        const data = await res.json();
        setTask(data);
    }
    useEffect(() => {
        fetchTask();
    }, [])
    const handleDelete = async (taskId) => {
        try {
            const res = await fetch(`/api/todo/${taskId}`, {
                method: "DELETE"
            });
            if (!res.ok) {
                throw new Error("Error deleteing the task")
            }
            setTask((prev) =>
                prev.filter((task) => task._id !== taskId)
            );
            toast.success("Sucesfully deleted the task")
        } catch (error) {
            toast.error("Error while deleting the task")
        }
    }
    return (
        <div className="min-h-screen flex flex-col gap-2 p-10">
            <h1 className="font-bold text-lg">Delete Tasks</h1>
            {
                tasks.map((task, index) => {
                    return (
                        <div className="flex justify-between gap-2" key={index}>
                            <div className=" bg-gray-200 p-5 rounded-sm flex-1" key={index}>{task.title}</div>
                            <div className="bg-red-500 text-white flex items-center cursor-pointer text-center px-6 py-1 rounded-sm" onClick={() => handleDelete(task._id)}>Delete</div>
                        </div>
                    )
                })
            }
        </div>
    )
}