import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import Todo from "@/models/todoModels";

//TO read all the todos
export async function GET() {
    await connectDB();
    try {
        const todos = await Todo.find();
        return NextResponse.json(todos);
    } catch (error) {
        console.error("Error fetching todos:", error);
        return NextResponse.json({ error: "Failed to fetch todos" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await connectDB();
    try {
        const body = await req.json();
        const newTodo = await Todo.create(
            {
                title: body.title
            }
        );
        return NextResponse.json({
            newTodo,
            message: "Todo created successfully"
        }, { status: 201 });
    } catch (error) {
        console.error("Error creating a new todo:", error);
        return NextResponse.json({ error: "Failed to fetch todos" }, { status: 500 });
    }
}