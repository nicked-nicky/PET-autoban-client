export interface HeaderWithSubProps {
	header: string;
	sub: string;
}

export function HeaderWithSub({ header, sub }: HeaderWithSubProps) {
	return (
		<div className="fade-entry visible w-fit inline-flex flex-col justify-center items-start gap-1.25">
			<div className=" justify-start text-white min-[1001px]:text-6xl max-[1000px]:text-4xl font-black">
				{header}
			</div>
			<div className=" justify-start text-white min-[1001px]:text-3xl max-[1000px]:text-xl font-normal">
				{sub}
			</div>
		</div>
	);
}
