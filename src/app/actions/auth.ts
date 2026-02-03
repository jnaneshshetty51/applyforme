'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const formSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

const registerSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
});

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', {
            ...Object.fromEntries(formData),
            redirect: true,
            redirectTo: '/dashboard',
        });
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        throw error;
    }
}

export async function register(
    prevState: string | undefined,
    formData: FormData,
) {
    const data = Object.fromEntries(formData);
    const parsed = registerSchema.safeParse(data);

    if (!parsed.success) {
        return 'Invalid data.';
    }

    const { email, password, name } = parsed.data;

    try {
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return 'User already exists.';
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
            },
        });

        // We don't sign in automatically here to keep it simple, 
        // or we could call signIn directly. For now, redirect to login.

    } catch (error) {
        console.error('Registration error:', error);
        return 'Failed to create user.';
    }

    // Note: We can't return a redirect from here if we want to show a success message 
    // without using a redirect to a success page. 
    // Commonly we redirect manually in the client or return "Success".
    return 'Success';
}

export async function mockAuthenticate() {
    try {
        await signIn('credentials', {
            email: 'demo@applyfor.me',
            password: 'mock-login',
            redirect: true,
            redirectTo: '/dashboard',
        });
    } catch (error) {
        if (error instanceof AuthError) {
            return 'Mock login failed. Please try again.';
        }
        throw error;
    }
}

export async function mockAdminAuthenticate() {
    try {
        await signIn('credentials', {
            email: 'admin@applyfor.me',
            password: 'mock-admin',
            redirect: true,
            redirectTo: '/admin',
        });
    } catch (error) {
        if (error instanceof AuthError) {
            return 'Admin login failed.';
        }
        throw error;
    }
}
