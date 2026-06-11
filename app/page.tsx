"use client";

import { useState, useEffect } from "react";

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
}

export default function HomePage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");

    const [users, setUsers] = useState<User[]>([]);

    const [editId, setEditId] = useState<string | null>(null);

    // Get User
    const fetchUser = async () => {
        const res = await fetch("/api/users");
        const data = await res.json();
        setUsers(data.data);
    };

    //Load Data
    useEffect(() => {
        fetchUser();
    }, []);

    // Create User or Update User

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Update User
        if (editId) {
            await fetch(`/api/users/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, role }),
            });
            alert("User Updated");
            setEditId(null);

            fetchUser();
        } else {
            const res = await fetch("/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, role }),
            });

            const data = await res.json();
            console.log(data);
            alert("User Created");

            setName("");
            setEmail("");
            setRole("");

            fetchUser();
        }
    };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();

    //     const res = await fetch("/api/users", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({ name, email, role }),
    //     });

    //     const data = await res.json();
    //     console.log(data);
    //     alert("User Created");

    //     setName("");
    //     setEmail("");
    //     setRole("");
    // };

    const handleEdit = (user: User) => {
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
        setEditId(user._id);
    };

    const handleDelete = async (id: string) => {
        await fetch(`/api/users/${id}`, {
            method: "DELETE",
        });
        alert("User Deleted");
        fetchUser();
    };

    return (
        <div>
            <h1>({editId ? "Updated User" : "Create User"})</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="text"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="text"
                    placeholder="Enter Role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                />

                <br />
                <br />

                <button type="submit">
                    {editId ? "Update User" : "Create User"}
                </button>
            </form>

            <hr />

            <h2>Users List</h2>
            {users.map((user) => (
                <div key={user._id}>
                    {user.name} - {user.email}
                    <br />
                    {user.role.toUpperCase()}
                    <button
                        style={{ marginLeft: "10px" }}
                        onClick={() => handleEdit(user)}
                    >
                        Edit User
                    </button>
                    <button
                        style={{ marginLeft: "10px" }}
                        onClick={() => handleDelete(user._id)}
                    >
                        Delete User
                    </button>
                    <hr />
                </div>
            ))}
        </div>
    );
}
