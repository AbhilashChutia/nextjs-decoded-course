"use client";
import { useEffect, useState } from "react";

type Post = {
    id: number;
    title: string;
    content: string;
};

export default function HomePage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [id, setId] = useState("");

    async function getPosts() {
        const res = await fetch("http://localhost:3000/api/posts");
        const data = await res.json();
        setPosts(data);
    }

    async function createPost() {
        const res = await fetch("http://localhost:3000/api/posts", {
            method: "POST",
            headers: {
                "Content-Type": "applciation/json",
            },
            body: JSON.stringify({ title, content }),
        });

        setTitle("");
        setContent("");
        getPosts();
    }

    async function patchPost() {
        await fetch(`http://localhost:3000/api/posts/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title }),
        });

        setId("");
        setTitle("");
        getPosts();
    }

    async function putPost() {
        await fetch(`http://localhost:3000/api/posts/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title, content }),
        });

        setId("");
        setTitle("");
        setContent("");
        getPosts();
    }

    async function deletePost() {
        await fetch(`http://localhost:3000/api/posts/${id}`, {
            method: "DELETE",
        });

        setId("");
        getPosts();
    }

    useEffect(() => {
        getPosts();
    }, []);

    return (
        <div>
            <h1>GET, PATCH, PUT, DELETE and POST Api</h1>
            <button onClick={getPosts}>GET Posts</button>
            <div>
                <input
                    placeholder="ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                />
                <br />
                <input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <br />
                <input
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <br />
                <div>
                    <button onClick={createPost}>POST</button>
                    <button onClick={patchPost}>PATCH</button>
                    <button onClick={putPost}>PUT</button>
                    <button onClick={deletePost}>DELETE</button>
                </div>
            </div>
            <pre>{JSON.stringify(posts, null, 2)}</pre>
        </div>
    );
}

// export default async function HomePage() {
//     const res = await fetch("http://localhost:3000/api/posts");
//     const posts = await res.json();

//     return (
//         <div>
//             <h1>Posts from GET Api</h1>
//             <ul>
//                 {posts.map((post) => (
//                     <li key={post.id}>{post.title}</li>
//                 ))}
//             </ul>
//         </div>
//     );
// }
