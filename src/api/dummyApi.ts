import { api } from "./axios";

export type AuthUser = {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    age: number;
    email: string;

    image?: string;
    gender?: string;

    phone?: string;
    birthDate?: string;
    address?: {
        address?: string;
        city?: string;
        postalCode?: string;
        state?: string;
        country?: string;
    };

    company?: {
        name?: string;
        department?: string;
        title?: string;
    };

    token: string;
};


export type User = {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
};

export async function loginApi(username: string, password: string) {
    const { data } = await api.post<AuthUser>("/auth/login", { username, password });
    return data;
}

export async function fetchUsersApi() {
    const { data } = await api.get<{ users: User[] }>("/users");
    return data.users;
}
