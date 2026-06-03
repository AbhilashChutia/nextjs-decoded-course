"use client";
import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1 className="text-3xl font-bold">Counter: {count}</h1>
            <button
                onClick={() => setCount(count + 1)}
                className="p-1 m-1 border rounded"
            >
                Increment
            </button>
            <button
                onClick={() => setCount(count - 1)}
                className="p-1 m-1 border rounded"
            >
                Decrement
            </button>
        </div>
    );
}
