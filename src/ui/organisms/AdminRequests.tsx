// src/ui/organisms/AdminRequests.tsx
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import {
	deleteAdminRequest,
	getAdminRequests,
	updateRequestStatus,
	type AdminRequest,
} from "../../api/admin";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { RequestCard } from "../atoms/RequestCard";
import { RequestPreview } from "../atoms/RequestPreview";

export function AdminRequests() {
	const [requests, setRequests] = useState<AdminRequest[]>([]);
	const [selectedId, setSelectedId] = useState<number | null>(null);
	const [loading, setLoading] = useState(true);

	const fetchRequests = async () => {
		try {
			const data = await getAdminRequests();
			setRequests(data);
		} catch {
			//
		} finally {
			setLoading(false);
		}
	};
	useEffect(() => {
		fetchRequests();
	}, []);

	const handleStatusToggle = async (
		id: number,
		currentStatus: "pending" | "confirmed",
	) => {
		const newStatus = currentStatus === "pending" ? "pending" : "confirmed";
		console.log(newStatus);
		try {
			await updateRequestStatus(id, newStatus);
			setRequests((reqs) =>
				reqs.map((r) =>
					r.id === id ? { ...r, status: newStatus } : r,
				),
			);
		} catch {
			alert("Не удалось изменить статус");
		}
	};

	const handleDelete = async (id: number) => {
		if (!confirm("Удалить эту заявку?")) return;
		try {
			await deleteAdminRequest(id);
			if (selectedId === id) setSelectedId(null);
			fetchRequests();
		} catch {
			alert("Не удалось удалить");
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
	const selectedRequest = requests.find((r) => r.id === selectedId);

	return (
		<div className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13 mb-40">
			<HeaderWithSub
				header="Управление заявками"
				sub="Просмотр, изменение статуса и удаление"
			/>
			<div className="flex flex-row w-full gap-5">
				{/* LEFT: Preview List */}
				<div className="w-1/3 flex flex-col gap-3">
					<div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto pr-2">
						{requests.map((req) => (
							<RequestPreview
								key={req.id}
								id={req.id}
								name={req.name}
								description={req.problemDescription}
								status={req.status}
								isSelected={selectedId === req.id}
								onClick={() => setSelectedId(req.id)}
							/>
						))}
					</div>
				</div>
				{/* RIGHT: Detail Viewport */}
				<div className="w-2/3">
					{selectedRequest ? (
						<RequestCard
							id={selectedRequest.id}
							status={selectedRequest.status}
							description={selectedRequest.problemDescription}
							createdAt={new Date(selectedRequest.createdAt)}
							files={selectedRequest.files?.map(
								(f) =>
									`${import.meta.env.VITE_API_URL || "http://localhost:3000"}/uploads/${f}`,
							)}
							isAdmin={true}
							onStatusToggle={handleStatusToggle}
							onDelete={handleDelete}
						/>
					) : (
						<div className="text-white/60 text-lg glass-panel p-7 flex items-center justify-center min-h-56">
							Выберите заявку для просмотра
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
