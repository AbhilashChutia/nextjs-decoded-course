import React from "react";
import Link from "next/link";

const blogs = [
    { slug: "nextjs", title: "NextJs Basics" },
    { slug: "react", title: "React Basics" },
    { slug: "node", title: "NodeJs Basics" },
];

const BlogPage = () => {
    return (
        <>
            <h1 className="text-3xl font-bold">Blog Page</h1>
            <ul className="list-disc pl-10">
                {blogs.map((blog) => (
                    <li key={blog.slug}>
                        <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default BlogPage;
