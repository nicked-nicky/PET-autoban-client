import { useNavigate } from "react-router-dom";
import { getButtonSize, type ButtonSize } from "../../tokens/button";

export interface IconButtonProps {
	icon: React.ReactNode;
	blur?: boolean;
	size?: ButtonSize;
	animate?: boolean;
	onClick?: () => void;
	path?: string;
	useHAT?: boolean;
	className?: string;
}

export function IconButton({
	icon,
	onClick,
	animate = false,
	blur = false,
	size = "lg",
	useHAT = true,
}: IconButtonProps) {
	const sizeToken = getButtonSize(size);
	return (
		<div
			className={`${animate && "fade-entry visible"} btn-smooth  ${sizeToken.icon} cursor-pointer bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden ${useHAT && "hover:bg-white/20 active:bg-white/40 hover:outline-white/40 active:outline-white/60"} ${blur ? "backdrop-blur-2xl" : ""}`}
			onClick={onClick}
		>
			{icon}
		</div>
	);
}

export function IconLinkButton({
	icon,
	animate = false,
	blur = false,
	size = "lg",
	path = "/",
	className,
}: IconButtonProps) {
	const navigate = useNavigate();
	const sizeToken = getButtonSize(size);
	return (
		<div
			className={`${animate && "fade-entry visible"} btn-smooth  ${sizeToken.icon} cursor-pointer bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden hover:bg-white/20 active:bg-white/40 ${blur ? "backdrop-blur-2xl" : ""} ${className}`}
			onClick={() => navigate(path)}
		>
			{icon}
		</div>
	);
}
