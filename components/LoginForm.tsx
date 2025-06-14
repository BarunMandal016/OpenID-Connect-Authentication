'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, SubmitHandler } from 'react-hook-form';
import { loginSchema, FormData } from '../zodSchema/login';
import { signIn } from 'next-auth/react';
import { useAuthStore } from '../stores/userStore';
interface LoginFormProps {
    className?: string;
}

const LoginForm = ({ className }: LoginFormProps) => {
    const setUser = useAuthStore((state) => state.setUser);
    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isSubmitting, isValid },
    } = useForm<FormData>({
        // defaultValues: {
        //   email: "test@email.com",
        // }

        resolver: zodResolver(loginSchema),
    });

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        try {
            const result = await signIn('credentials', {
                redirect: false,
                email: data.email, // <-- use email, not username
                password: data.password,
            });

            if (result?.error) {
                setError('root', { message: result.error });
            } else {
                setUser({ name: data.email, email: data.email });
                reset();
            }
            console.log(data);
        } catch (error) {
            console.error('Login failed:', error);
            setError('root', {
                message: 'This email is already taken',
            });
        }
    };

    return (
        <form
            className={`${className} gap-5 flex flex-col mt-10 w-auto p-5 mx-10 rounded-2xl bg-zinc-50 border shadow-md items-center`}
            onSubmit={handleSubmit(onSubmit)}
        >
            <div className="justify-between flex w-full gap-2 items-center">
                <label htmlFor="email">Email</label>
                <input
                    {...register('email')}
                    id="email"
                    type="text"
                    placeholder="Email"
                    className="border border-zinc-300 p-2 rounded"
                />
                {errors.email && <span className="text-red-500">{errors.email.message}</span>}
            </div>

            <div className="justify-between flex w-full gap-2 items-center">
                <label htmlFor="password">Password</label>
                <input
                    {...register('password')}
                    id="password"
                    type="password"
                    placeholder="Password"
                    className="border border-zinc-300 p-2 rounded"
                />
                {errors.password && <span className="text-red-500">{errors.password.message}</span>}
            </div>

            <button
                disabled={isSubmitting || !isValid}
                type="submit"
                onClick={() => console.log('Login button clicked')}
                className={`bg-blue-500 text-white px-2 py-1 rounded w-fit
        ${isValid ? 'hover:bg-blue-600 transition-colors duration-200 cursor-pointer' : 'cursor-not-allowed'}
    `}
            >
                {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
            {errors.root && <span className="text-red-500">{errors.root.message}</span>}
        </form>
    );
};

export default LoginForm;
