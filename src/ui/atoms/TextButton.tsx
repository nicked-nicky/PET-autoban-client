import React from "react";
import { getButtonSize, type ButtonSize } from "../../tokens/button";

export interface TextButtonProps {
	children: string | number | React.ReactNode;
	blur?: boolean;
	animate?: boolean;
	size?: ButtonSize;
	onClick?: () => void;
	disabled?: boolean;
}

export function TextButton({
	children,
	blur = false,
	animate = false,
	size = "lg",
	onClick,
	disabled,
}: TextButtonProps) {
	const sizeToken = getButtonSize(size);
	return (
		<div
			className={`${animate && "fade-entry visible"} btn-smooth  ${sizeToken.padding} cursor-pointer bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 inline-flex flex-row justify-center items-center  overflow-hidden hover:bg-white/20 active:bg-white/40 ${blur ? "backdrop-blur-2xl" : ""} ${disabled && "pointer-events-none bg-white/5 text-white/50"}`}
			onClick={onClick}
		>
			<div
				className={`flex gap-2.5 flex-row justify-center items-center text-center text-white ${sizeToken.text}`}
			>
				{children}
			</div>
		</div>
	);
}
