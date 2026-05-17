/* eslint-disable @typescript-eslint/no-explicit-any */
import { Lock, Mail, User2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../../api/auth";
import { useAuth } from "../../hooks/useAuth.tsx";
import { getButtonSize } from "../../tokens/button";
import { FormTextField } from "../atoms/FormTextField";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { TextButton } from "../atoms/TextButton";
import { ButtonArray } from "../molecules/ButtonArray";

export function AuthForm() {
	const user = useAuth(); // Not strictly needed here, but shows context usage
	const navigate = useNavigate();
	const [isLogin, setIsLogin] = useState(true);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const firstNameRef = useRef<HTMLInputElement>(null);
	const lastNameRef = useRef<HTMLInputElement>(null);
	const emailRef = useRef<HTMLInputElement>(null);
	const passwordRef = useRef<HTMLInputElement>(null);

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setError(null);
		setIsLoading(true);

		const email = emailRef.current?.value.trim();
		const password = passwordRef.current?.value;
		if (!email || !password) {
			setError("Email и пароль обязательны");
			setIsLoading(false);
			return;
		}
		if (password.length < 6) {
			setError("Пароль минимум 6 символов");
			setIsLoading(false);
			return;
		}

		try {
			if (isLogin) {
				const res = await login({ email, password });
				if (!res.success)
					throw new Error(res.message || "Ошибка входа");
				await user.refresh();
				if (user.user?.role === "admin") {
					navigate("/admin", { replace: true });
				} else {
					navigate("/profile", { replace: true });
				}
			} else {
				const firstName = firstNameRef.current?.value.trim();
				const lastName = lastNameRef.current?.value.trim();
				if (!firstName || !lastName)
					throw new Error("Заполните имя и фамилию");
				await register({ email, password, firstName, lastName });
				setIsLogin(true);
				setError("Регистрация успешна! Теперь войдите.");
			}
		} catch (err: any) {
			setError(
				err.response?.data?.message ||
					err.message ||
					"Произошла ошибка",
			);
		} finally {
			setIsLoading(false);
		}
	};

	const buttonSize = getButtonSize("lg");
	const messageClasses =
		"fade-entry visible w-full p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl text-base text-white";

	return (
		<form
			onSubmit={handleSubmit}
			className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13"
			noValidate
		>
			<HeaderWithSub
				header={isLogin ? "Авторизация" : "Регистрация"}
				sub={
					isLogin
						? "Рады видеть вас снова"
						: "Просматривайте статус заявок"
				}
			/>
			<div className="w-full flex justify-center items-center flex-col gap-5.5">
				{!isLogin && (
					<>
						<FormTextField
							icon={<User2 size={34} color="white" />}
							type="text"
							ref={firstNameRef}
							placeholder="Имя"
						/>
						<FormTextField
							icon={<User2 size={34} color="white" />}
							type="text"
							ref={lastNameRef}
							placeholder="Фамилия"
						/>
					</>
				)}
				<FormTextField
					icon={<Mail size={34} color="white" />}
					type="email"
					ref={emailRef}
					placeholder="email@example.com"
				/>
				<FormTextField
					icon={<Lock size={34} color="white" />}
					type="password"
					ref={passwordRef}
					placeholder="Пароль"
				/>
			</div>
			{error && <div className={messageClasses}>{error}</div>}
			<div className="w-full flex justify-center items-center flex-col flex-wrap gap-5">
				<ButtonArray>
					<TextButton
						blur
						animate
						onClick={() => {
							setIsLogin((v) => !v);
							setError(null);
						}}
					>
						{isLogin ? (
							<>
								Нет аккаунта? <b>Регистрация</b>
							</>
						) : (
							<>
								Есть аккаунт? <b>Авторизоваться</b>
							</>
						)}
					</TextButton>
					<button
						type="submit"
						disabled={isLoading}
						className={`${buttonSize.padding} cursor-pointer bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 inline-flex flex-row justify-center items-center overflow-hidden hover:bg-white/20 active:bg-white/40 backdrop-blur-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all fade-entry visible`}
					>
						<div
							className={`text-center justify-start text-white ${buttonSize.text}`}
						>
							{isLoading
								? "Загрузка..."
								: isLogin
									? "Войти"
									: "Зарегистрироваться"}
						</div>
					</button>
				</ButtonArray>
			</div>
		</form>
	);
}
