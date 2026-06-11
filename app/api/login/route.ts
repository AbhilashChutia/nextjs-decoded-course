import { NextResponse } from "next/server";

export async function POST(request: Response) {
    const { email, password } = await request.json();

    // Credential Demo
    if (email === "admin@test.com" && password === "1234") {
        const response = NextResponse.json({
            message: "Login Successful",
        });

        // Auth Cookies
        response.cookies.set("auth", "true", {
            httpOnly: true,
            path: "/",
        });

        return response;
    }

    return NextResponse.json(
        {
            message: "Invalid credentials",
        },
        { status: 401 },
    );
}
