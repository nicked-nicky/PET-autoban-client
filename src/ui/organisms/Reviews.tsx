import { useEffect, useState } from "react";
import { getReviews } from "../../api/reviews";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import type { ReviewCardProps } from "../atoms/ReviewCard";
import { ReviewArray } from "../molecules/ReviewArray";

export interface ReviewsProps {
	reviewBlockRef: React.RefObject<HTMLDivElement | null>;
}

export function Reviews({ reviewBlockRef }: ReviewsProps) {
	const [reviewCards, setReviewCards] = useState<ReviewCardProps[] | null>(
		null,
	);
	useEffect(() => {
		async function getCards() {
			const cards = async () => await getReviews();
			setReviewCards(await cards());
		}
		getCards();
	}, []);

	return (
		<div
			ref={reviewBlockRef}
			className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13"
		>
			<HeaderWithSub
				header="Отзывы"
				sub="Не верьте наслово, послушайте, что говорят наши клиенты"
			/>
			{reviewCards && <ReviewArray cards={reviewCards} />}
		</div>
	);
}
