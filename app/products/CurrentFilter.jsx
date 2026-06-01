"use client";
import { useSearchParams } from "next/navigation";

export default function CurrentFilter() {
    const searchParams = useSearchParams();
    const category = searchParams.get("category") || "all";

    return (
        <div>
            <h1 className="text-2xl font-bold">
                Current Filter: {category || "All"}
            </h1>
        </div>
    );
}
