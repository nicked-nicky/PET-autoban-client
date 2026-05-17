import { Loader2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import {
	deleteAdminUser,
	getAdminUsers,
	toggleUserRole,
	type AdminUser,
} from "../../api/admin";
import { useAuth } from "../../hooks/useAuth";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { IconButton } from "../atoms/IconButton";
import { TextButton } from "../atoms/TextButton";

export default function AdminUsers() {
	const [users, setUsers] = useState<AdminUser[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const { user: currentUser } = useAuth();
	const fetchUsers = async () => {
		try {
			const data = await getAdminUsers();
			setUsers(data);
		} catch {
			setError("Не удалось загрузить пользователей");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const wrapper = async () => fetchUsers();
		wrapper();
	}, []);

	const handleToggleRole = async (id: number) => {
		try {
			await toggleUserRole(id);
			fetchUsers(); // Refresh list
		} catch {
			alert("Не удалось изменить роль");
		}
	};

	const handleDelete = async (id: number) => {
		if (!confirm("Удалить пользователя и все его заявки?")) return;
		try {
			await deleteAdminUser(id);
			fetchUsers();
		} catch {
			alert("Не удалось удалить пользователя");
		}
	};

	if (loading)
		return (
			<div className="text-white w-full h-screen text-xl flex justify-center items-center">
				<div className="inline animate-spin">
					<Loader2 size={58} />
				</div>
			</div>
		);
	if (error)
		return (
			<div className="w-full h-screen flex justify-center items-center text-red-400 text-xl">
				{error}
			</div>
		);

	const filteredUsers = users.filter((u) => u.id !== currentUser?.id);

	return (
		<div className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13">
			<HeaderWithSub
				header="Управление пользователями"
				sub="Изменение ролей и удаление аккаунтов"
			/>

			<div className="flex flex-col gap-3 w-full">
				{filteredUsers.map((user) => (
					<div
						key={user.id}
						className="fade-entry visible self-stretch p-2.5 bg-white/10 rounded-[49px] outline-1 -outline-offset-1 outline-white/25 backdrop-blur-xl inline-flex justify-between items-center"
					>
						<div className="flex justify-start items-center gap-2.5">
							<div className="px-5 py-2.5 bg-white/10 rounded-[138px] outline-1 -outline-offset-1 outline-white/20 flex justify-center items-center gap-2">
								<span className="text-white text-base font-medium">
									{user.role === "admin"
										? "Администратор"
										: "Пользователь"}
								</span>
							</div>
							<span className="text-white text-base font-bold">
								{user.email}{" "}
								{user.firstName || user.lastName
									? `— ${user.firstName || ""} ${user.lastName || ""}`.trim()
									: ""}
							</span>
						</div>
						<div className="flex justify-start items-center gap-2.5">
							<TextButton
								size="md"
								onClick={() => handleToggleRole(user.id)}
							>
								{user.role === "admin"
									? "Снять с должности"
									: "Повысить"}
							</TextButton>
							<IconButton
								icon={<Trash2 color="white" size={20} />}
								size="md"
								onClick={() => handleDelete(user.id)}
							/>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
