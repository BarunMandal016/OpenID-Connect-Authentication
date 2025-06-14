import { NextRequest, NextResponse } from 'next/server';

// In-memory users array for demo (replace with DB in real apps)
let users = [{ id: 1, name: 'Barun' }];

// GET /api/users
export async function GET() {
    return NextResponse.json(users);
}

// POST /api/users
export async function POST(req: NextRequest) {
    const body = await req.json();
    const newUser = { id: Date.now(), ...body };
    users.push(newUser);
    return NextResponse.json(newUser, { status: 201 });
}

// PUT /api/users?id=1
export async function PUT(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get('id'));
    const body = await req.json();
    users = users.map((u) => (u.id === id ? { ...u, ...body } : u));
    return NextResponse.json({ message: 'User updated' });
}

// DELETE /api/users?id=1
export async function DELETE(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get('id'));
    users = users.filter((u) => u.id !== id);
    return NextResponse.json({ message: 'User deleted' });
}
