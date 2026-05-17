export interface FooterIconProps {
	label: string;
	sub: string;
	icon: React.ReactNode;
	copyright: React.ReactNode;
}

export function FooterIcon({ label, sub, icon, copyright }: FooterIconProps) {
	return (
		<div className="mb-12 flex flex-col justify-center items-center gap-2">
			<div className="inline-flex justify-center items-center gap-3">
				{icon}
				<div className="w-fit inline-flex flex-col justify-start items-start gap-1">
					<div className="self-stretch justify-start text-white text-base font-normal">
						{sub}
					</div>
					<div className="self-stretch justify-start text-white text-4xl font-bold">
						{label}
					</div>
				</div>
			</div>
			<p className="text-white/30 text-xs text-center">{copyright}</p>
		</div>
	);
}
