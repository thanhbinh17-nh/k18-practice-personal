export type User = {
    id: number;
    name: string;
    email: string;
    facebook?: string | null;
    avatar?: string | null;
    hobbies?: string | null;
    role: 'admin' | 'user';
    is_active: number;
    created_at?: string;
    updated_at?: string;
};

export type LoginRequest = {
    email: string;
    password: string;
};

export type LoginResponse = {
    success: boolean;
    data: {
        token: string;
        user: User;
        expires_in: number;
    };
};

export type CreateUserRequest = {
    name: string;
    email: string;
    password: string;
    facebook?: string;
    avatar?: string;
    hobbies?: string;
    role?: 'admin' | 'user';
};

export type CreateUserResponse = {
    success: boolean;
    user: User;
};

export type UpdateUserRequest = {
    id: number;
    name: string;
    email: string;
    facebook?: string;
    avatar?: string;
    hobbies?: string;
    role?: 'admin' | 'user';
};

export type UpdateUserResponse = {
    success: boolean;
    user: User;
};

export type UserListResponse = {
    success: boolean;
    users: User[];
};

export type DeleteUserResponse = {
    success: boolean;
    deleted: {
        id: string;
        message: string;
    };
};