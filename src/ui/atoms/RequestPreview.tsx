import { ChevronRight } from "lucide-react";
import { IconButton } from "./IconButton";

export interface RequestPreviewProps {
	id: number;
	name: string;
	description?: string;
	status: "pending" | "confirmed";
	isSelected?: boolean;
	onClick?: () => void;
}

export function RequestPreview({
	id,
	description,
	isSelected,
	onClick,
}: Partial<RequestPreviewProps>) {
	const truncate = (text: string, limit = 40) =>
		text.length > limit ? text.slice(0, limit) + "..." : text;
	return (
		<div
			onClick={onClick}
			className={`fade-entry visible w-full pl-5 pr-2.5 py-2.5 bg-white/10 rounded-[49px] outline-1 -outline-offset-1 ${isSelected ? "outline-white/30 bg-white/20" : "outline-white/20"} backdrop-blur-xl inline-flex justify-between items-center cursor-pointer hover:bg-white/20 transition-colors`}
		>
			<div className="flex flex-col justify-center items-start gap-1">
				<span className="text-white text-base font-bold">
					Заявка №{id}
				</span>
				{description && (
					<span className="text-white/60 text-sm">
						{truncate(description)}
					</span>
				)}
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
