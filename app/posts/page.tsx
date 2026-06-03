interface Post {
    id: number;
    title: string;
    body: string;
}

export default async function Posts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        cache: "no-store",
        // next: { revalidate: 2 },
    });

    // if (!res.ok) {
    //     throw new Error("Failed to fetch posts!");
    // }

    const posts: Post[] = await res.json();

    return (
        <div>
            <h1 className="text-3xl font-bold">Posts Fetch from Server</h1>
            <ul className="list-disc pl-8 marker:text-3xl marker:text-blue-500">
                {posts.slice(0, 5).map((post) => (
                    <li key={post.id} className="p-2">
                        <h2 className="text-2xl font-bold">{post.title}</h2>
                        <h2 className="pl-3">{post.body}</h2>
                    </li>
                ))}
            </ul>
        </div>
    );
}
