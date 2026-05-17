export interface SeparatorProps {
	variant?: "vertical" | "horizontal";
	className?: string;
	decorative?: boolean;
}

export function Separator({
	variant = "vertical",
	className = "",
	decorative = true,
}: SeparatorProps) {
	const baseStyles = "flex-shrink-0 bg-white/20";
	const variants = {
		vertical: "w-[1px] h-auto self-stretch",
		horizontal: "h-[1px] w-auto",
	};

	const Element = decorative ? "div" : "hr";

	return (
		<Element
			role={decorative ? undefined : "separator"}
			aria-orientation={decorative ? undefined : variant}
			className={`${baseStyles} ${variants[variant]} ${className}`}
		/>
	);
}
