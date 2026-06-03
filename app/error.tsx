"use client";

export default function Error({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    return (
        <div>
            <h1>Something went wrong</h1>
            <p>{error.message}</p>
            <button
                onClick={() => reset()}
                className="border rounded p-2 m-1 cursor-pointer"
            >
                Try Again
            </button>
        </div>
    );
}
