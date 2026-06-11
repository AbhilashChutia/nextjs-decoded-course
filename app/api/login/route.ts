import { NextResponse } from "next/server";
import { generateToken } from "@/lib/jwt";

export async function POST(request: Request) {
    const { email, password } = await request.json();

    // Demo
    if (email === "admin@test.com" && password === "1234") {
        const token = generateToken({ email });

        return NextResponse.json({
            message: "Login Successful",
            token,
        });
    }

    return NextResponse.json(
        {
            message: "Invalid Credentials",
        },
        {
            status: 401,
        },
    );
}
