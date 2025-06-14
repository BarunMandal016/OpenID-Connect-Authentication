// export { auth as middleware } from "@/auth";
// import { NextResponse,NextRequest } from "next/server";

// export async function middlewarefun(req: NextRequest) {
//     console.log("Middleware is running");
//     return NextResponse.next();

// }

// export const config = {
//   matcher: ["/api/users/:path*"], // Protects all /api/users routes
// };

import { NextResponse, NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
    console.log('Middleware is running for:', req.nextUrl.pathname);
    console.log('Middleware is running');
    return NextResponse.next();
}

export const config = {
    matcher: ['/api/users/'], // Protects all /api/users routes
};
