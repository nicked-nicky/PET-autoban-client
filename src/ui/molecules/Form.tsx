// src/ui/molecules/Form.tsx — KEY FIX
import { Mail, Phone, User2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { createRequest } from "../../api/requests";
import { getButtonSize } from "../../tokens/button";
import { FormFileField } from "../atoms/FormFileField";
import { FormTextField } from "../atoms/FormTextField";

export function Form() {
	const nameRef = useRef<HTMLInputElement>(null);
	const phoneRef = useRef<HTMLInputElement>(null);
	const emailRef = useRef<HTMLInputElement>(null);
	const [description, setDescription] = useState("");
	const [images, setImages] = useState<File[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [submitSuccess, setSubmitSuccess] = useState(false);

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setSubmitError(null);
		setSubmitSuccess(false);

		try {
			const name = nameRef.current?.value.trim();
			const phone = phoneRef.current?.value.trim();
			const email = emailRef.current?.value.trim();
			if (!name || !phone) throw new Error("Имя и телефон обязательны");

			await createRequest({
				name,
				phone,
				email: email || undefined,
				problemDescription: description || undefined,
				images: images.length > 0 ? images : undefined,
			});

			setSubmitSuccess(true);
			nameRef.current!.value = "";
			phoneRef.current!.value = "";
			if (emailRef.current) emailRef.current.value = "";
			setDescription("");
			setImages([]);
			setTimeout(() => setSubmitSuccess(false), 5000);
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (err: any) {
			setSubmitError(
				err.response?.data?.message || err.message || "Ошибка отправки",
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	const buttonSize = getButtonSize("lg");
	const messageClasses =
		"fade-entry visible w-fit p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl flex items-center gap-3 text-base text-white";

	return (
		<form
			onSubmit={handleSubmit}
			className="w-full flex justify-center items-center flex-col flex-wrap gap-5"
			noValidate
		>
			<div className="w-full flex justify-center items-center flex-row flex-wrap h-full gap-5">
				<FormTextField
					icon={
						<User2
							size={34}
							color="white"
							className="@max-[1000px]:hidden"
						/>
					}
					type="text"
					ref={nameRef}
					placeholder="Иван Сергеев"
				/>
				<FormTextField
					icon={
						<Phone
							size={34}
							color="white"
							className="@max-[1000px]:hidden"
						/>
					}
					type="phone"
					ref={phoneRef}
					placeholder="+7(978)123-45-56"
				/>
				<FormTextField
					icon={
						<Mail
							size={34}
							color="white"
							className="@max-[1000px]:hidden"
						/>
					}
					type="email"
					ref={emailRef}
					placeholder="email@example.com"
				/>
			</div>
			<div className="w-full flex justify-center items-center flex-row flex-wrap gap-5 self-stretch">
				<FormFileField
					type="image"
					value={images}
					onChange={(val) => setImages(val as File[])}
				/>
				<FormFileField
					type="text"
					value={description}
					onChange={(val) => setDescription(val as string)}
					placeholder="Опишите проблему..."
				/>
			</div>
			<div className="w-fit flex flex-col items-center gap-4 mt-5">
				{submitError && (
					<div className={messageClasses}>{submitError}</div>
				)}
				{submitSuccess && (
					<div className={messageClasses}>
						Заявка отправлена! Мы свяжемся с вами.
					</div>
				)}
				<button
					type="submit"
					disabled={isSubmitting}
					className={`${buttonSize.padding} cursor-pointer bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 inline-flex flex-row justify-center items-center overflow-hidden hover:bg-white/20 active:bg-white/40 backdrop-blur-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all fade-entry visible`}
				>
					<div
						className={`text-center justify-start text-white ${buttonSize.text}`}
					>
						{isSubmitting ? "Отправка..." : "Отправить заявку"}
					</div>
				</button>
				<p className="text-white/30 text-xs @max-[1000px]:text-md text-center max-w-md">
					Нажимая «Отправить», вы соглашаетесь с обработкой
					персональных данных
				</p>
			</div>
		</form>
	);
}
