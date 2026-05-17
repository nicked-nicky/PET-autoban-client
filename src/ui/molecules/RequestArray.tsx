import { useState } from "react";
import { deleteRequest } from "../../api/requests";
import { RequestCard, type RequestCardProps } from "../atoms/RequestCard";

export interface RequestArrayProps {
	cards: Array<RequestCardProps>;
	onRefresh?: () => void;
}

export function RequestArray({ cards, onRefresh }: RequestArrayProps) {
	const [deletingId, setDeletingId] = useState<number | null>(null);

	const handleDelete = async (id: number) => {
		if (!confirm("Вы уверены, что хотите удалить эту заявку?")) return;

		setDeletingId(id);
		try {
			await deleteRequest(id);
			onRefresh?.(); // Refresh parent data
		} catch {
			alert("Не удалось удалить заявку");
		} finally {
			setDeletingId(null);
		}
	};

	if (!cards || cards.length === 0) {
		return (
			<div className="text-white/60 text-lg text-center py-10">
				У вас пока нет заявок. Оставьте первую!
			</div>
		);
	}

	return (
		<div className="w-full flex flex-row justify-center items-start flex-wrap gap-5">
			{cards.map((req) => (
				<RequestCard
					key={req.id}
					id={req.id}
					status={req.status}
					description={req.description}
					files={req.files}
					createdAt={req.createdAt}
					onDelete={deletingId === req.id ? undefined : handleDelete}
				/>
			))}
		</div>
	);
}
