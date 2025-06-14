import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: 'Email', type: 'text' }, // change to email
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                console.log('Credentials received:', credentials);
                if (!credentials || !credentials.password) {
                    return null;
                }
                if (
                    credentials.email === 'test@example.com' &&
                    credentials.password === 'password'
                ) {
                    return { id: 'user1', name: 'Test User', email: 'test@example.com' };
                }
                return null; // Or throw an error

                // const response = await fetch("https://your-auth-api.com/login", {
                //   method: "POST",
                //   headers: {
                //     "Content-Type": "application/json",
                //   },
                //   body: JSON.stringify(credentials),
                // })

                // if (!response.ok) return null
                // return (await response.json()) ?? null
            },
        }),
    ],
    // pages: {
    //     signIn: '/',
    // }
});
