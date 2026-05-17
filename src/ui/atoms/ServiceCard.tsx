import { convertTime } from "../../utils/timeConverter";

export interface ServiceCardProps {
	name: string;
	desc: string;
	cost: number;
	icon: React.ReactNode;
	approximateDuration: number;
}

export function ServiceCard({
	name,
	desc,
	cost,
	icon,
	approximateDuration,
}: ServiceCardProps) {
	return (
		<div
			className="fade-entry visible 
			
			w-[calc(50%-10px)] min-w-100 
			
			@max-[1000px]:w-full @max-[1000px]:min-w-full
			
			p-7 @max-[1000px]:p-7

			self-stretch bg-white/10 rounded-[45px] @max-[1000px]:rounded-6xl

			outline-1 -outline-offset-1 outline-white/20 

			inline-flex flex-col justify-between items-start gap-5 backdrop-blur-2xl"
		>
			<div className="self-stretch inline-flex justify-start items-center gap-6 @max-[1000px]:gap-3">
				<div className="@max-[1000px]:scale-90">{icon}</div>
				<div className="w-96 @max-[1000px]:w-full justify-start text-white text-2xl @max-[1000px]:text-lg font-bold">
					{name}
				</div>
			</div>

			<div className="self-stretch justify-start text-white text-xl @max-[1000px]:text-base font-normal">
				{desc}
			</div>

			<div className="self-stretch justify-start text-white text-xl @max-[1000px]:text-base font-normal">
				Цена: ~{cost.toFixed(2)} ₽
				<br className="@max-[1000px]:hidden" />
				<span className="@max-[1000px]:block @max-[1000px]:mt-1">
					Срок: {convertTime(approximateDuration)}
				</span>
			</div>
		</div>
	);
}
