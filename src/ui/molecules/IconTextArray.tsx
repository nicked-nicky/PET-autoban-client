export interface IconTextArrayProps {
	label: string;
	align: "left" | "center" | "right";
	children: React.ReactNode;
	className?: string;
}

export function IconTextArray({
	label,
	align,
	children,
	className,
}: IconTextArrayProps) {
	const alignStyle = {
		left: "items-start",
		center: "items-center",
		right: "items-end",
	};

	return (
		<div
			className={`w-fit inline-flex flex-col gap-3.5 ${alignStyle[align]} ${className}`}
		>
			<p className="text-white text-base font-medium">{label}</p>
			<div
				className={`flex flex-col justify-start gap-2.5 ${alignStyle[align]} ${className}`}
			>
				{children}
			</div>
		</div>
	);
}
