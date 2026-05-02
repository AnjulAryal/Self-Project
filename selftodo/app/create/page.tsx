"use client";
import { useState } from "react";
import toast from "react-hot-toast";
export default function create() {
    const [title, setTitle] = useState("");
    const createTask = async () => {
        if (!title.trim()) {
            toast.error("Empty Input cannot be addressed..")
            return;
        }
        try {
            const res = await fetch("/api/todo",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ title })
                })
            const data = await res.json();

            if (!res.ok) {
                toast.error(data.message || "Failed to create a task")
            } else {
                setTitle("");
                toast.success("Sucessfully craete the task")
            }

        } catch (error) {
            toast.error("Cannot create a task");
        }

    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-300">
            <div className="bg-white rounded-2xl p-10 flex flex-col items-center gap-5 w-full max-w-md m-4">
                <h1 className=" font-bold ">Create a Task</h1>
                <input type="text"
                    className="w-full border p-1 rounded-sm"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    className="w-full rounded-sm bg-blue-400 text-white p-2 cursor-pointer"
                    onClick={createTask}
                >Add a Task</button>
            </div>
        </div>
    )
}


