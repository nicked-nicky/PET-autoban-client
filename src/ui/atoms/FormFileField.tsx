// src/ui/atoms/FormFileField.tsx
import { X } from "lucide-react";
import { TextButton } from "./TextButton";

export interface FormFileFieldProps {
	type?: "text" | "image";
	value?: File[] | string;
	onChange?: (value: File[] | string) => void;
	placeholder?: string;
	className?: string;
	ref?: React.RefObject<HTMLTextAreaElement | null>;
}

const ALLOWED_EXTS = new Set([".jpg", ".jpeg", ".png"]);

function isValidFile(file: File): boolean {
	const ext = file.name.toLowerCase().substring(file.name.lastIndexOf("."));
	return ALLOWED_EXTS.has(ext);
}

export function FormFileField({
	type = "text",
	value,
	onChange,
	placeholder = "",
	className = "",
	ref,
}: FormFileFieldProps) {
	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files?.length || !onChange) return;

		const validFiles = Array.from(files).filter(isValidFile);

		if (validFiles.length === 0) {
			alert("Разрешены только файлы: .jpg, .png");
			e.target.value = "";
			return;
		}

		onChange(validFiles);
		e.target.value = ""; // Allow re-selecting same file
	};

	const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		if (onChange) onChange(e.target.value);
	};

	const removeFile = (index: number) => {
		if (Array.isArray(value) && onChange) {
			const newFiles = value.filter((_, i) => i !== index);
			onChange(newFiles);
		}
	};

	const baseClasses = `fade-entry btn-smooth visible w-[calc(50%-10px)] @max-[1000px]:w-full min-h-48 p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl ${className}`;
	const fileItemClasses =
		"flex items-center justify-between p-3 bg-white/5 rounded-[35px] outline-1 -outline-offset-1 outline-white/10 hover:bg-white/10 transition-colors";

	if (type === "image") {
		const files = Array.isArray(value) ? value : [];
		return (
			<div
				className={`${baseClasses} flex flex-col justify-center items-center gap-4`}
			>
				<label className="cursor-pointer">
					<input
						type="file"
						accept=".jpg,.jpeg,.png"
						multiple
						className="hidden"
						onChange={handleFileChange}
					/>
					<TextButton blur>Прикрепить фото</TextButton>
				</label>

				{files.length > 0 && (
					<div className="w-full flex flex-col gap-2 h-fit pr-2">
						{files.map((file, index) => (
							<div
								key={`${file.name}-${index}`}
								className={fileItemClasses}
							>
								<span className="text-white/80 text-sm truncate flex-1 mr-2">
									{file.name}
								</span>
								<span className="text-white/40 text-xs shrink-0">
									{(file.size / 1024 / 1024).toFixed(1)} MB
								</span>
								<button
									type="button"
									onClick={() => removeFile(index)}
									className="text-white/60 btn-smooth  hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
								>
									<X size={14} />
								</button>
							</div>
						))}
					</div>
				)}

				{files.length === 0 && (
					<p className="text-white/40 text-sm text-center">
						Можно выбрать несколько изображений (.jpg, .png)
					</p>
				)}
			</div>
		);
	}

	const textValue = typeof value === "string" ? value : "";
	return (
		<div
			className={`${baseClasses} btn-smooth  flex flex-col justify-center h-fit hover:border-white/40 hover:bg-white/20 active:bg-white/40 focus-within:bg-white/20`}
		>
			<textarea
				placeholder={placeholder || "Опишите вашу проблему..."}
				value={textValue}
				onChange={handleTextChange}
				ref={ref}
				className="flex-1 w-full bg-transparent text-white placeholder:text-white/20 text-xl outline-0 resize-none leading-relaxed scrollbar-thumb-white/20"
			/>
		</div>
	);
}
