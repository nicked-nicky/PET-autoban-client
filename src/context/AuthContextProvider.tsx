import { useEffect, useState } from "react";
import { checkAuth } from "../api/auth";
import { AuthContext, type UserInfo } from "./AuthContext";

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<UserInfo | null>(null);
	const [loading, setLoading] = useState(true);

	const fetchUser = async () => {
		try {
			const userData = await checkAuth();
			setUser((userData as UserInfo) || null);
		} catch {
			setUser(null);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchUser();
	}, []);

	return (
		<AuthContext.Provider
			value={{
				isAuthenticated: !!user,
				user,
				loading,
				refresh: fetchUser,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
