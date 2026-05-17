/* eslint-disable @typescript-eslint/no-explicit-any */
// src/ui/organisms/ProfilePage.tsx
import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, logout } from "../../api/auth";
import { useAuth } from "../../hooks/useAuth";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { IconButton } from "../atoms/IconButton";
import type { RequestCardProps } from "../atoms/RequestCard";
import { RequestArray } from "../molecules/RequestArray";

export function ProfilePage() {
	const navigate = useNavigate();
	const { isAuthenticated, loading: authLoading, refresh } = useAuth();
	const [data, setData] = useState<any>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!authLoading && !isAuthenticated) {
			navigate("/auth", { replace: true });
			return;
		}
		if (isAuthenticated) {
			getProfile()
				.then(setData)
				.catch(() => setError("Не удалось загрузить профиль"));
		}
	}, [isAuthenticated, authLoading, navigate]);

	const handleLogout = async () => {
		try {
			await logout();
		} catch {
			// Ignore errors - cookie may already be cleared
		}
		await refresh();
		navigate("/auth", { replace: true });
	};

	if (authLoading)
		return (
			<div className="pt-30 min-[1400px]:px-60 text-white text-xl animate-pulse">
				Загрузка...
			</div>
		);
	if (!isAuthenticated) return null;
	if (error)
		return (
			<div className="pt-30 min-[1400px]:px-60 text-white text-xl">
				{error}
			</div>
		);

	return (
		<div className="pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col gap-8 pb-40">
			<div className="flex justify-between @max-[1000px]:justify-center items-center flex-wrap gap-4">
				<HeaderWithSub
					header={`Привет, ${data?.user?.firstName || "Пользователь"}`}
					sub="Ваш личный кабинет и ваши заявки"
				/>
				<IconButton
					icon={<LogOut color="white" size={28} />}
					blur
					animate
					onClick={handleLogout}
					size="lg"
				/>
			</div>
			{data?.requests?.length === 0 ? (
				<p className="text-white/60 text-lg">
					У вас пока нет заявок. Оставьте первую!
				</p>
			) : (
				<RequestArray
					cards={data?.requests?.map(
						(req: any): RequestCardProps => ({
							id: req.id,
							status: req.status || "pending",
							description: req.problemDescription,
							createdAt: new Date(req.createdAt),
							files: req.files?.map(
								(fname: string) => `${fname}`,
							),
						}),
					)}
					onRefresh={() => {
						getProfile()
							.then(setData)
							.catch(() =>
								setError("Не удалось обновить данные"),
							);
					}}
				/>
			)}
		</div>
	);
}
