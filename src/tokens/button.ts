import type { IconButtonProps } from "../ui/atoms/IconButton";
import type { TextButtonProps } from "../ui/atoms/TextButton";

export type Button = TextButtonProps | IconButtonProps;

export const ButtonSizes = {
	sm: {
		text: "text-base font-medium",
		padding: "px-5 py-2.5",
		icon: "p-2",
	},
	md: {
		text: "text-base font-normal",
		padding: "px-5 py-2.5",
		icon: "p-3",
	},
	lg: {
		text: "text-xl font-normal",
		padding: "h-16 px-6 py-6",
		icon: "size-16",
	},
};

export type ButtonSize = keyof typeof ButtonSizes;

export function getButtonSize(size: ButtonSize = "lg"): {
	text: string;
	padding: string;
	icon: string;
} {
	return ButtonSizes[size];
}
