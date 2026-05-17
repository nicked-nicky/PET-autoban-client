import { Star, User2 } from "lucide-react";

export interface ReviewCardProps {
	name: string;
	rating: Rating;
	body: string;
	date: Date;
}

export type Rating = 0 | 1 | 2 | 3 | 4 | 5;

export function ReviewCard({ name, date, rating, body }: ReviewCardProps) {
	const formattedDate = new Intl.DateTimeFormat("ru-RU").format(date);
	return (
		<div
			className="fade-entry visible w-[calc(50%-10px)] @max-[1000px]:min-w-full self-stretch p-7 @max-[1000px]:p-6 
		bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl flex flex-col justify-between items-start @max-[1000px]:gap-5 @min-[1001px]:gap-11"
		>
			<div className="w-full inline-flex justify-between items-center">
				<div className="flex justify-start items-center @max-[1000px]:gap-2">
					<User2 size={58} color="white" />
					<div className="inline-flex flex-col justify-center items-start">
						<p className="text-white @max-[1000px]:text-xl @min-[1001px]:text-2xl font-bold">
							{name}
						</p>
						<p className="text-white @max-[1000px]:text-sm @min-[1001px]:text-base font-normal">
							от {formattedDate}
						</p>
					</div>
				</div>
				<div className="flex justify-start items-center">
					<Rating rating={rating} />
				</div>
			</div>
			<div className="self-stretch justify-start text-white @max-[1000px]:text-md @min-[1001px]:text-xl font-normal">
				{body}
			</div>
		</div>
	);
}

function Rating({ rating }: { rating: Rating }) {
	const starsArray = Array.from({ length: 5 });

	return (
		<>
			{starsArray.map((_, index) => {
				const isFilled = index < rating;

				return (
					<Star
						key={index}
						size={24}
						fill={isFilled ? "white" : "transparent"}
						color="white"
					/>
				);
			})}
		</>
	);
}
