import type { ReactNode } from "react";
import "./../globals.css";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <section className="p-2 bg-gray-700">
            <aside className="p-2 bg-gray-500">
                <h2 className="text-2xl font-bold mb-4 text-white">
                    Dashboard Sidebar
                </h2>
                <ul className="list-disc pl-10 text-white">
                    <li>Overview</li>
                    <li>Analytics</li>
                    <li>Settings</li>
                </ul>
            </aside>
            <div className="p-1">{children}</div>
        </section>
    );
}
