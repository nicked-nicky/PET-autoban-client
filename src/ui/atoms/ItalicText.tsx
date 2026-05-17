export interface ItalicTextProps {
	children: string;
}

export function ItalicText({ children }: ItalicTextProps) {
	return (
		<div className="fade-entry visible w-fit justify-start text-white @max-[1000px]:text-md @min-[1001px]:text-2xl italic font-normal">
			{children}
		</div>
	);
}
