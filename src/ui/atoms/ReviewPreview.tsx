import { ChevronRight, Star } from "lucide-react";
import { IconButton } from "./IconButton";
import type { Rating } from "./ReviewCard";

export interface ReviewPreviewProps {
	id: number;
	body: string;
	name: string;
	rating: Rating;
	isSelected?: boolean;
	onClick?: () => void;
}

export function ReviewPreview({
	body,
	rating,
	name,
	isSelected,
	onClick,
}: Partial<ReviewPreviewProps>) {
	const truncate = (text: string, limit = 15) =>
		text.length > limit ? text.slice(0, limit) + "..." : text;
	return (
		<div
			onClick={onClick}
			className={`fade-entry visible w-full flex flex-row justify-between items-center rounded-full bg-white/10 outline-1 -outline-offset-1 ${isSelected ? "outline-white/40" : "outline-white/20"} text-center p-4.5 hover:bg-white/20 active:bg-white/40 cursor-pointer transition-colors`}
		>
			<div className="inline-flex flex-row justify-center items-center gap-2">
				<div className="inline-flex flex-row justify-center items-center gap-1 text-md text-white font-bold p-2.5 rounded-full bg-white/10 outline-1 -outline-offset-1 outline-white/20">
					{rating} <Star fill="white" color="white" size={18} />
				</div>
				<p className="text-md text-white font-normal">
					{name + " - " + truncate(body)}
				</p>
			</div>
			<IconButton
				size="md"
				blur
				useHAT={false}
				icon={<ChevronRight size={20} color="white" />}
			/>
		</div>
	);
}
