export interface IntroTextProps {
	label: string;
	sub: string;
	children: React.ReactNode;
}

export function IntroText({ label, sub, children }: IntroTextProps) {
	return (
		<div className="min-[1000px]:w-170 inline-flex flex-col justify-center items-center gap-14">
			<div className="self-stretch flex flex-col justify-start items-start gap-px">
				<div className="min-[1001px]:text-4xl max-[1000px]:text-2xl fade-entry visible self-stretch text-center justify-start text-white font-normal italic">
					{sub}
				</div>
				<div className="min-[1001px]:text-8xl max-[1000px]:text-6xl fade-entry visible self-stretch text-center justify-start text-white font-black">
					{label}
				</div>
			</div>
			<div className="fade-entry visible self-stretch text-center justify-start">
				<span className="text-white min-[1001px]:text-3xl max-[1000px]:text-2xl font-normal">
					{children}
				</span>
			</div>
		</div>
	);
}
