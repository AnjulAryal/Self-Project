import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import Todo from "@/models/todoModels";



export async function PUT(req: Request, { params }: any) {
    await connectDB();
    const body = await req.json();
    const { id } = await params;

    const updated = await Todo.findByIdAndUpdate(
        id,
        {
            title: body.title,
            completed: body.completed,
        },
        { returnDocument: "after" }
    );

    return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: any) {
    await connectDB();

    const { id } = await params;

    await Todo.findByIdAndDelete(id);

    return NextResponse.json({ message: "Deleted" });
}