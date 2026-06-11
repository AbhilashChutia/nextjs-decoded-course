import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function GET(request: Request) {
    const authHeader = request.headers.get("Authorization");

    if (!authHeader) {
        return NextResponse.json(
            {
                message: "Unauthorized",
            },
            {
                status: 401,
            },
        );
    }

    const token = authHeader.split(" ")[1];

    try {
        const user = verifyToken(token);

        return NextResponse.json({
            message: "Protected Data",
            user,
        });
    } catch (error) {
        return NextResponse.json(
            {
                message: "Invalid Token",
            },
            {
                status: 401,
            },
        );
    }
}
