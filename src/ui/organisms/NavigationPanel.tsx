// src/ui/organisms/NavigationPanel.tsx
import {
	ChevronLeft,
	Home,
	LogIn,
	LogOut,
	MessageSquare,
	Star,
	User2,
	UserCog2,
	Wrench,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { IconButton, IconLinkButton } from "../atoms/IconButton";
import { TextButton } from "../atoms/TextButton";
import { ButtonArray } from "../molecules/ButtonArray";

export interface NavigationPanelProps {
	isNavShown: boolean;
	isMainPage: boolean;
	isAdminPage: boolean;
	isToken: boolean;
	isAdmin?: boolean;
	mainScroll?: (e?: React.MouseEvent) => void;
	servicesScroll?: (e?: React.MouseEvent) => void;
	reviewScroll?: (e?: React.MouseEvent) => void;
	ctaScroll?: (e?: React.MouseEvent) => void;
	onLogout?: () => void;
}

export function NavigationPanel({
	isNavShown,
	isMainPage,
	isAdminPage = false,
	isToken,
	isAdmin = false,
	mainScroll,
	servicesScroll,
	reviewScroll,
	ctaScroll,
	onLogout,
}: NavigationPanelProps) {
	const navigate = useNavigate();
	if (!isMainPage) isNavShown = true;

	if (isAdminPage) {
		return (
			<div
				className={`fade-entry ${isNavShown ? "visible" : "pointer-events-none"} 
					p-2.5 bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl  flex justify-between items-center gap-2 
					@max-[1000px]:px-3 @max-[1000px]:py-2 w-full`}
			>
				<IconLinkButton
					size="sm"
					path="/"
					icon={<Home color="white" size={24} />}
				/>

				{/* Desktop: Text buttons | Mobile: Icon buttons */}
				<div className="hidden @max-[400px]:flex gap-1.5">
					<IconButton
						size="sm"
						blur
						icon={<User2 color="white" size={24} />}
						onClick={() => navigate("/admin/users")}
						aria-label="Пользователи"
					/>
					<IconButton
						size="sm"
						blur
						icon={<Star color="white" size={24} />}
						onClick={() => navigate("/admin/reviews")}
						aria-label="Отзывы"
					/>
					<IconButton
						size="sm"
						blur
						icon={<MessageSquare color="white" size={24} />}
						onClick={() => navigate("/admin/requests")}
						aria-label="Заявки"
					/>
				</div>
				<div className="hidden @min-[1001px]:flex">
					<ButtonArray>
						<TextButton
							size="sm"
							onClick={() => navigate("/admin/users")}
						>
							Пользователи
						</TextButton>
						<TextButton
							size="sm"
							onClick={() => navigate("/admin/reviews")}
						>
							Отзывы
						</TextButton>
						<TextButton
							size="sm"
							onClick={() => navigate("/admin/requests")}
						>
							Заявки
						</TextButton>
					</ButtonArray>
				</div>

				<IconButton
					icon={<LogOut color="white" size={24} />}
					size="sm"
					onClick={onLogout}
					aria-label="Выйти"
				/>
			</div>
		);
	}

	let ProfileButton = (
		<IconLinkButton
			icon={<LogIn color="white" size={28} />}
			path="/auth"
			size="sm"
			aria-label="Войти"
		/>
	);
	if (isToken) {
		ProfileButton = (
			<IconLinkButton
				path="/profile"
				size="sm"
				icon={<User2 color="white" size={28} />}
				aria-label="Профиль"
			/>
		);
	}

	return (
		<div
			className={`fade-entry ${isNavShown ? "visible" : "pointer-events-none"} 
				${!isMainPage ? "w-fit" : "w-full"} 
				p-2.5 bg-white/10 rounded-full outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl 
				inline-flex justify-between items-center gap-2
				@max-[1000px]:px-3 @max-[1000px]:py-2 @max-[1000px]:rounded-full @max-[1000px]:justify-between`}
		>
			{isMainPage ? (
				<IconButton
					onClick={mainScroll}
					size="sm"
					icon={<Home color="white" size={28} />}
					aria-label="На главную"
				/>
			) : (
				<IconLinkButton
					path="/"
					size="sm"
					icon={<ChevronLeft color="white" size={28} />}
					aria-label="Назад"
				/>
			)}

			{isMainPage && (
				<>
					{/* Desktop: Text buttons */}
					<div className="hidden @min-[1001px]:flex">
						<ButtonArray>
							<TextButton onClick={servicesScroll} size="sm">
								Услуги и Цены
							</TextButton>
							<TextButton onClick={reviewScroll} size="sm">
								Отзывы
							</TextButton>
							<TextButton onClick={ctaScroll} size="sm">
								Оставить заявку
							</TextButton>
						</ButtonArray>
					</div>

					{/* Mobile: Icon buttons */}
					<div className="hidden @max-[1000px]:flex gap-2">
						<IconButton
							size="sm"
							blur
							icon={<Wrench color="white" size={28} />}
							onClick={servicesScroll}
							aria-label="Услуги"
						/>
						<IconButton
							size="sm"
							blur
							icon={<Star color="white" size={28} />}
							onClick={reviewScroll}
							aria-label="Отзывы"
						/>
						<IconButton
							size="sm"
							blur
							icon={<MessageSquare color="white" size={28} />}
							onClick={ctaScroll}
							aria-label="Заявка"
						/>
					</div>

					<div className="flex items-center gap-1.5">
						{isAdmin && (
							<IconLinkButton
								size="sm"
								path="/admin"
								icon={<UserCog2 size={28} color="white" />}
								aria-label="Админ-панель"
								className="@max-[400px]:hidden"
							/>
						)}
						{ProfileButton}
					</div>
				</>
			)}
		</div>
	);
}
