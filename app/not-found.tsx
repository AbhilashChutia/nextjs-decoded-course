import Link from "next/link";

export default function NotFount() {
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold">404 - Page not found</h1>
            <p>Sorry, the page you are looking for does not exist!</p>
            <Link href="/" className="border p-2 m-1 rounded">
                Go back to the Home Page
            </Link>
        </div>
    );
}
