import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { PrismaAdapter } from '@auth/prisma-adapter';

// Wrapper to fix PrismaAdapter type mismatch if any
const adapter = PrismaAdapter(prisma);

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    adapter,
    session: { strategy: 'jwt' }, // Use JWT for credentials provider support
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.role = token.role;
                session.user.id = token.sub as string;
            }
            return session;
        }
    },
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                // Mock Login Support
                if (credentials?.email === 'demo@applyfor.me' && credentials?.password === 'mock-login') {
                    try {
                        let user = await prisma.user.findUnique({ where: { email: 'demo@applyfor.me' } });
                        if (!user) {
                            user = await prisma.user.create({
                                data: { email: 'demo@applyfor.me', name: 'Demo User', credits: 100, role: 'USER' }
                            });
                        }
                        return user;
                    } catch (error) {
                        console.error('Mock login invalid', error);
                        return null;
                    }
                }

                // Admin Mock Login
                if (credentials?.email === 'admin@applyfor.me' && credentials?.password === 'mock-admin') {
                    try {
                        let user = await prisma.user.findUnique({ where: { email: 'admin@applyfor.me' } });
                        if (!user) {
                            user = await prisma.user.create({
                                data: { email: 'admin@applyfor.me', name: 'Admin User', credits: 999, role: 'ADMIN' }
                            });
                        }
                        return user;
                    } catch (error) {
                        console.error('Admin mock login invalid', error);
                        return null;
                    }
                }

                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(6) })
                    .safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;
                    const user = await prisma.user.findUnique({ where: { email } });

                    if (!user || !user.password) return null;

                    const passwordsMatch = await bcrypt.compare(password, user.password);
                    if (passwordsMatch) return user;
                }

                console.log('Invalid credentials');
                return null;
            },
        }),
    ],
});
