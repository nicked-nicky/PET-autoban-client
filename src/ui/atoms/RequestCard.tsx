import { Check, Trash2, Watch } from "lucide-react";
import { IconButton } from "./IconButton";
import { TextButton } from "./TextButton";

export type RequestStatus = "pending" | "confirmed";

export interface RequestCardProps {
	id: number;
	status: RequestStatus;
	description?: string;
	createdAt: Date;
	files?: string[];
	onDelete?: (id: number) => void;
	isAdmin?: boolean;
	onStatusToggle?: (id: number, newStatus: "pending" | "confirmed") => void;
}

export function RequestCard({
	id,
	status,
	description,
	createdAt,
	files = [],
	onDelete,
	isAdmin = false,
	onStatusToggle,
}: RequestCardProps) {
	const formattedDate = new Intl.DateTimeFormat("ru-RU").format(createdAt);

	const statusConfig = {
		pending: {
			icon: <Watch color="white" size={28} />,
			label: "В обработке",
		},
		confirmed: {
			icon: <Check color="white" size={28} />,
			label: "Принят",
		},
	};

	const config = statusConfig[status];
	const hasImages = files.length > 0;
	const imageCount = files.length;
	const visibleImages = isAdmin ? files : files.slice(0, 3);
	const remainingCount = imageCount - 3;

	// ✅ Dynamic layout based on image count
	const getImageClasses = (count: number) => {
		if (count === 1) return { container: "", item: "w-full", gap: "" };
		if (count === 2)
			return {
				container: "flex-row flex-wrap",
				item: "w-[calc(50%-5px)]",
				gap: "gap-2.5",
			};
		return {
			// 3 or more visible
			container: "flex-row flex-wrap",
			item: "w-[calc(33%-3px)]",
			gap: "gap-1.5 @max-[1000px]:gap-1",
		};
	};

	const { container, item, gap } = getImageClasses(Math.min(imageCount, 3));

	const handleImageClick = (src: string) => {
		window.open(src, "_blank", "noopener,noreferrer");
	};

	return (
		<div
			className={`fade-entry visible ${isAdmin ? "w-full" : "w-[calc(50%-10px)]"} @max-[1000px]:w-full min-h-56 p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl inline-flex flex-col justify-between self-stretch items-start gap-6`}
		>
			{/* Header */}
			<div className="self-stretch inline-flex justify-between items-center">
				<div className="justify-start text-white text-2xl font-bold">
					Заявка №{id} от {formattedDate}
				</div>
			</div>

			{/* Description */}
			{description && (
				<div className="self-stretch justify-start text-white/80 text-base font-normal leading-relaxed">
					{description}
				</div>
			)}

			{/* Images Grid */}
			{hasImages && !isAdmin && (
				<>
					<div className={`w-full h-fit flex ${container} ${gap}`}>
						{visibleImages.map((src, idx) => (
							<img
								key={idx}
								src={src}
								alt={`Attachment ${idx + 1}`}
								className={`${item} h-full object-cover rounded-[20px] outline-1 -outline-offset-1 outline-white/20 hover:outline-white/40 transition-all cursor-pointer`}
								loading="lazy"
								onClick={() => handleImageClick(src)}
								onError={(e) => {
									(
										e.target as HTMLImageElement
									).style.display = "none";
								}}
							/>
						))}
					</div>

					{/* "+N images" indicator */}
					{remainingCount > 0 && (
						<div className="rounded-full p-7 w-full flex justify-center items-center bg-white/10 border border-white/20">
							<span className="text-white text-base font-normal">
								+{remainingCount} изображений
							</span>
						</div>
					)}
				</>
			)}

			{hasImages && isAdmin && (
				<>
					<div className={`w-full h-fit flex flex-col gap-5`}>
						{visibleImages.map((src, idx) => (
							<img
								key={idx}
								src={src}
								alt={`Attachment ${idx + 1}`}
								className={`w-full object-cover rounded-[20px] outline-1 -outline-offset-1 outline-white/20 hover:outline-white/40 transition-all cursor-pointer`}
								loading="lazy"
								onClick={() => handleImageClick(src)}
								onError={(e) => {
									(
										e.target as HTMLImageElement
									).style.display = "none";
								}}
							/>
						))}
					</div>
				</>
			)}

			<div className="self-stretch inline-flex justify-between items-center">
				{isAdmin ? (
					<TextButton
						blur
						size="lg"
						onClick={() =>
							onStatusToggle?.(
								id,
								status === "pending" ? "confirmed" : "pending",
							)
						}
					>
						{status === "pending" ? (
							<>
								<Check color="white" size={28} /> Подтвердить
							</>
						) : (
							<>
								<Watch color="white" size={20} /> Вернуть в
								обработку
							</>
						)}
					</TextButton>
				) : (
					<div className="p-4.5 bg-white/10 outline-white/20 rounded-full outline-1 -outline-offset-1 flex justify-center items-center gap-3.5">
						{config.icon}
						<span className="text-white text-xl font-normal">
							{config.label}
						</span>
					</div>
				)}

				<IconButton
					icon={<Trash2 color="white" size={24} />}
					size="lg"
					blur
					onClick={() => onDelete?.(id)}
				/>
			</div>
		</div>
	);
}
