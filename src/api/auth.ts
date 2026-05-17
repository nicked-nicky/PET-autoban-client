// src/api/auth.ts
import { api } from "./axios";

export interface AuthPayload {
	email: string;
	password: string;
	firstName?: string;
	lastName?: string;
}
export interface AuthResponse {
	success: boolean;
	code: number;
	message: string;
	user?: {
		firstName?: string;
		lastName?: string;
		email: string;
		role: string;
	};
}
export interface ProfileResponse {
	success: boolean;
	code: number;
	data: {
		user: {
			id: number;
			firstName?: string;
			lastName?: string;
			email: string;
			role: string;
		};
		requests: Array<{
			id: number;
			name: string;
			phone: string;
			problemDescription?: string;
			files?: string[];
			createdAt: string;
		}>;
	};
}

export const login = async (data: Pick<AuthPayload, "email" | "password">) => {
	const { data: res } = await api.post<AuthResponse>("/auth/login", data);
	return res;
};

export const register = async (data: AuthPayload) => {
	const { data: res } = await api.post<AuthResponse>("/auth/register", data);
	return res;
};

export const logout = async () => {
	await api.post("/auth/logout");
};

export const getProfile = async () => {
	const { data } = await api.get<ProfileResponse>("/profile");
	return data.data;
};

export const checkAuth = async () => {
	try {
		const { data } = await api.get<{
			success: boolean;
			code: number;
			user: {
				id: number;
				email: string;
				role: "user" | "admin";
				firstName?: string;
				lastName?: string;
			};
		}>("/auth/me");
		return data.success ? data.user : null;
	} catch {
		return null;
	}
};
