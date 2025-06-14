// default code for the API route in Next.js
import { NextResponse, NextRequest } from 'next/server';
import { z } from 'zod';

const schema = z.object({
    id: z.string().uuid(),
    name: z.string().min(2).max(100),
    email: z.string().email(),
});

// GET /api/users
export async function GET() {
    // Simulate fetching users from a database
    const users = [
        { id: '1', name: 'Alice', email: 'alice@example.com' },
        { id: '2', name: 'Bob', email: 'bob@example.com' },
    ];

    return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
    const body = await req.json();
    const result = schema.safeParse(body);

    if (!result.success) {
        return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }

    // Handle valid data
    return NextResponse.json({ message: 'User created', user: result.data }, { status: 201 });
}
