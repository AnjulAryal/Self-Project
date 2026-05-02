import Link from "next/link";

export function Navbar() {
    return (
        <nav className="w-full bg-gray-100 flex items-center justify-between px-10 p-5 ">
            <h1 className="cursor-pointer "><Link href="/">Todo</Link></h1>
            <ul className="flex space-x-4">
                <li><Link href="/create">Create Task</Link></li>
                <li><Link href="/view">View Tasks</Link></li>
                <li><Link href="/editTask">EditTasks</Link></li>
                <li><Link href="/DeleteTask">Delete Task</Link></li>
            </ul>
        </nav>
    )
}