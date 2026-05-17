import type { ReviewCardProps } from "../ui/atoms/ReviewCard";
import { api } from "./axios";

export const getReviews = async () => {
	const { data } = await api.get<{
		success: boolean;
		code: number;
		data: ReviewCardProps[];
	}>("/reviews", {
		params: { limit: 100, offset: 0 },
	});
	return data.data;
};
