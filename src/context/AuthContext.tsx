import { createContext } from "react";

export interface UserInfo {
	id: number;
	email: string;
	role: "user" | "admin";
	firstName?: string;
	lastName?: string;
}
interface AuthContextType {
	isAuthenticated: boolean;
	user: UserInfo | null;
	loading: boolean;
	refresh: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
	undefined,
);
