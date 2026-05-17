export interface IconTextProps {
	icon: React.ReactNode;
	text?: string;
	children?: React.ReactNode;
}

export function IconText({ icon, text, children }: IconTextProps) {
	if (!text && !children) {
		throw Error(
			"IconText needs either the text or the children, none provided",
		);
	}

	return (
		<div className="size- inline-flex justify-center items-center gap-3.5">
			<div className="p-2.5 bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 flex justify-center items-center gap-2 backdrop-blur-2xl">
				{icon}
			</div>
			<div className="justify-start text-white text-base font-normal">
				{text ?? children}
			</div>
		</div>
	);
}
