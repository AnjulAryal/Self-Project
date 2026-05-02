"use client";
import { useState } from "react";
import { useEffect } from "react";
export default function view() {
    const [tasks, setTask] = useState([])
    const fetchTask = async () => {
        try {
            const res = await fetch("/api/todo");
            const data = await res.json();
            setTask(data);
        } catch (error) {
            console.log("Error while fetching the tasks..")
        }
    }
    useEffect(() => {
        fetchTask();
    }, []);
    return (
        <div className="min-h-screen flex flex-col gap-5 p-20">
            <h1 className="font-bold text-lg">Tasks</h1>
            <div className="flex flex-col gap-2">
                {
                    tasks.length === 0 ? (
                        <p>No task found</p>
                    ) : (
                        tasks.map((task, index) => {
                            return (
                                <div className=" bg-gray-200 p-5 rounded-sm" key={index}>{task.title}</div>
                            )
                        })
                    )
                }
            </div>
        </div>
    )
}
