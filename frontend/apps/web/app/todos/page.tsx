// frontend/apps/web/app/todos/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function TodoPage() {
    const { data: session, status } = useSession();

    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);


    // Your token is here:
    const access = session?.accessToken;
    console.log("SESSION:", session);
    console.log("STATUS:", status);

    async function loadTodos() {
        if (!access) return;

        try {
            const res = await fetch("http://localhost:8000/api/todos/todos/", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${access}`,
                },
            });

            const data = await res.json();
            setTodos(data.results);

            console.log("data.results log:", data.results);
        } catch (error) {
            console.error("Load error:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (status === "authenticated") {
            loadTodos();
        }
    }, [status, access]);

    async function handleCreate(e: any) {
        e.preventDefault();
        if (!access) return;

        setSubmitting(true);

        try {
            const res = await fetch("http://localhost:8000/api/todos/todos/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${access}`,
                },
                body: JSON.stringify({
                    title,
                    description,
                }),
            });

            if (!res.ok) {
                console.error("Create error:", await res.text());
                return;
            }

            setTitle("");
            setDescription("");

            loadTodos();
        } catch (error) {
            console.error("POST error:", error);
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(id: number) {
        if (!access) return;

        try {
            await fetch(`http://localhost:8000/api/todos/todos/${id}/`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${access}`,
                },
            });

            loadTodos(); // refresh list
        } catch (error) {
            console.error("Delete error:", error);
        }
    }

    async function handleToggleDone(id: number, done: boolean) {
        if (!access) return;

        try {
            await fetch(`http://localhost:8000/api/todos/todos/${id}/`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${access}`,
                },
                body: JSON.stringify({ done }),
            });

            loadTodos();
        } catch (error) {
            console.error("Update error:", error);
        }
    }



    if (status === "loading") return <div className="p-6">Checking login…</div>;
    if (status === "unauthenticated") return <div className="p-6">Please log in.</div>;
    if (loading) return <div className="p-6">Loading todos…</div>;

    return (
        <div className="p-6 space-y-8">
            <h1 className="text-3xl font-bold">Your Todos</h1>

            {/* Create Form */}
            <form
                onSubmit={handleCreate}
                className="border rounded p-4 space-y-3 max-w-md"
            >
                <h2 className="font-semibold text-lg">Create New Todo</h2>

                <div>
                    <label className="block text-sm font-medium">Title</label>
                    <input
                        className="w-full border rounded px-2 py-1"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium">Description</label>
                    <textarea
                        className="w-full border rounded px-2 py-1"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                    {submitting ? "Saving..." : "Create Todo"}
                </button>
            </form>

            {/* Todo List */}
            <ul className="space-y-3">
                {todos.map((todo: any) => (
                    <li
                        key={todo.id}
                        className="border rounded p-3 flex justify-between items-center"
                    >
                        <div>
                            <p className="font-medium">{todo.title}</p>
                            <p className="text-sm text-gray-500">{todo.description}</p>
                        </div>

                        <div className="flex space-x-2 items-center">
                            <button
                                onClick={() => handleToggleDone(todo.id, !todo.done)}
                                className="px-2 py-1 text-sm border rounded"
                            >
                                {todo.done ? "Undo" : "Done"}
                            </button>

                            <button
                                onClick={() => handleDelete(todo.id)}
                                className="px-2 py-1 text-sm border rounded text-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    </li>

                ))}
            </ul>
        </div>
    );
}
