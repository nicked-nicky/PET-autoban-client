import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../atoms/IconButton";
import { ReviewCard, type ReviewCardProps } from "../atoms/ReviewCard";
import { ButtonArray } from "./ButtonArray";

export interface ReviewArrayProps {
	cards: Array<ReviewCardProps>;
}

export function ReviewArray({ cards }: ReviewArrayProps) {
	const [currentIndex, setCurrentIndex] = useState(0);
	const itemsPerPage = 2;

	const visibleCards = cards.slice(currentIndex, currentIndex + itemsPerPage);

	const canGoBack = currentIndex > 0;
	const canGoForward = currentIndex + itemsPerPage < cards.length;

	const handlePrev = () => {
		if (canGoBack) {
			setCurrentIndex((prev) => prev - itemsPerPage);
		}
	};

	const handleNext = () => {
		if (canGoForward) {
			setCurrentIndex((prev) => prev + itemsPerPage);
		}
	};

	if (!cards || cards.length === 0) {
		return <div className="text-white text-xl">Нет отзывов</div>;
	}

	return (
		<div className="w-full flex flex-row flex-wrap justify-center items-center">
			<div className="w-full h-max flex flex-row flex-wrap gap-5 justify-center items-center select-none">
				{visibleCards.map((rvw, i) => {
					return (
						<ReviewCard
							key={currentIndex + i}
							name={rvw.name}
							body={rvw.body}
							date={rvw.date}
							rating={rvw.rating}
						/>
					);
				})}
			</div>
			{(canGoBack || canGoForward) && (
				<ButtonArray className="mt-5 gap-5">
					{canGoBack && (
						<IconButton
							icon={<ArrowLeft color="white" size={24} />}
							onClick={handlePrev}
							blur
							animate
						/>
					)}
					{canGoForward && (
						<IconButton
							icon={<ArrowRight color="white" size={24} />}
							onClick={handleNext}
							blur
							animate
						/>
					)}
				</ButtonArray>
			)}
		</div>
	);
}
