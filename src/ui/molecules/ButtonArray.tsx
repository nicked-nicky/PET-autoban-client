export interface ButtonArrayProps {
	isVertical?: boolean;
	className?: string;
	children: React.ReactNode;
}

export function ButtonArray({
	children,
	className = "",
	isVertical = false,
}: ButtonArrayProps) {
	const flex = isVertical ? "flex-col" : "flex-row";
	return (
		<div
			className={`inline-flex justify-center items-center gap-3.5 ${flex} ${className}`}
		>
			{children}
		</div>
	);
}
