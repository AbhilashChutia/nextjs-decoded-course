"use client";
import { useRouter } from "next/navigation";
import React from "react";

const DashboardPage = () => {
    const router = useRouter();

    function handleClick() {
        router.push("/");
    }

    return (
        <div>
            <h1 className="text-3xl font-bold ">Dashboard</h1>
            <button
                onClick={handleClick}
                className="p-0.5 m-2 bg-white cursor-pointer"
            >
                Go to Home Page
            </button>
        </div>
    );
};

export default DashboardPage;
