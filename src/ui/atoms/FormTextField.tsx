export interface FormTextFieldProps {
	icon: React.ReactNode;
	type: "text" | "phone" | "email" | "password";
	placeholder?: string;
	ref: React.RefObject<HTMLInputElement | null>;
	customPadding?: string;
}

export function FormTextField({
	ref,
	icon,
	placeholder = "",
	type = "text",
}: FormTextFieldProps) {
	function onClick() {
		if (!ref) {
			console.log("empty ref");
			return;
		}
		ref.current?.focus();
	}
	return (
		<div
			className={`fade-entry visible btn-smooth  w-[calc(50%-10px)] @max-[1000px]:w-full p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl inline-flex flex-row justify-center items-center hover:border-white/40 hover:bg-white/20 active:bg-white/40 focus-within:bg-white/20`}
			onClick={onClick}
		>
			{icon}
			<input
				ref={ref}
				type={type}
				placeholder={placeholder}
				className="flex-1 self-stretch btn-smooth  border-b border-white/25 placeholder:text-white/20 text-white/20 not-placeholder-shown:text-white focus:border-white/75 focus:outline-0 ml-2.5 text-xl outline-0"
			/>
		</div>
	);
}
