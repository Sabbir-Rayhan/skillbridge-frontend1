export interface CustomUser {
    id: string;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null;
    role: "student" | "tutor" | "admin"; // 👈 Manually add this
    status: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CustomSession {
    user: CustomUser;
    session: {
        id: string;
        expiresAt: Date;
        ipAddress?: string;
    }
}