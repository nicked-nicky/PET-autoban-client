import { Cog, Disc2, MonitorCog, Snowflake, SprayCan, Zap } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { type ReviewCardProps } from "./ui/atoms/ReviewCard";
import { type ServiceCardProps } from "./ui/atoms/ServiceCard";
import { AdminRequests } from "./ui/organisms/AdminRequests";
import { AdminReviews } from "./ui/organisms/AdminReviews";
import AdminUsers from "./ui/organisms/AdminUsers";
import { AuthForm } from "./ui/organisms/AuthForm";
import { CTAForm } from "./ui/organisms/CTAForm";
import { Footer } from "./ui/organisms/Footer";
import { Intro } from "./ui/organisms/Intro";
import { NavigationPanel } from "./ui/organisms/NavigationPanel";
import { ProfilePage } from "./ui/organisms/ProfilePage";
import { Reviews } from "./ui/organisms/Reviews";
import { Services } from "./ui/organisms/Services";

const serviceCards: Array<ServiceCardProps> = [
	{
		name: "Компьютерная диагностика & Тех. обслуживание",
		desc: "Считываем ошибки, меняем масла, фильтры, жидкости",
		cost: 500.0,
		icon: <MonitorCog size={58} color="white" />,
		approximateDuration: 60,
	},
	{
		name: "Двигатель & КПП",
		desc: "Капитальный ремонт, замена цепей/ремней, адаптация",
		cost: 2500.0,
		icon: <Cog size={58} color="white" />,
		approximateDuration: 64,
	},
	{
		name: "Ходовая & Тормоза",
		desc: "Рычаги, амортизаторы, колодки, диски, суппорты",
		cost: 900.0,
		icon: <Disc2 size={58} color="white" />,
		approximateDuration: 40,
	},
	{
		name: "Кузов & Покраска",
		desc: "Рихтовка, полировка, локальная и полная покраска",
		cost: 2500.0,
		icon: <SprayCan size={58} color="white" />,
		approximateDuration: 120,
	},
	{
		name: "Автоэлектрика",
		desc: "Диагностика проводки, установка доп. оборудования",
		cost: 1200.0,
		icon: <Zap size={58} color="white" />,
		approximateDuration: 0,
	},
	{
		name: "Сезонная подготовка",
		desc: "Замена шин, АКБ, проверка печки/кондиционера",
		cost: 1000.0,
		icon: <Snowflake size={58} color="white" />,
		approximateDuration: 30,
	},
];

const reviewCards: Array<ReviewCardProps> = [
	{
		name: "Елена",
		body: "Обращалась по поводу замены тормозных колодок. Всё сделали быстро и качественно, цена приятно удивила. Рекомендую!",
		rating: 5,
		date: new Date("May 10, 2026"),
	},
	{
		name: "Сергей",
		body: 'Приехал на диагностику двигателя, так как горел "чек". Ребята нашли проблему за 20 минут, всё объяснили и починили в тот же день.',
		rating: 5,
		date: new Date("May 3, 2026"),
	},
	{
		name: "Анна",
		body: "Делали сезонную замену шин. Очереди не было, мастера вежливые. Единственное, пришлось подождать нужную модель резины пару дней.",
		rating: 4,
		date: new Date("May 12, 2026"),
	},
	{
		name: "Михаил",
		body: "Ремонт подвески после зимы. Работа на совесть, дали гарантию на запчасти. Машину как новую отдали.",
		rating: 5,
		date: new Date("May 8, 2026"),
	},
	{
		name: "Виктория",
		body: "Обслуживание АКПП и замена масла. Процесс прозрачный, показывали старые фильтры. Спасибо за честный подход!",
		rating: 5,
		date: new Date("May 1, 2026"),
	},
	{
		name: "Олег",
		body: "Электрика барахлила, перестали работать стеклоподъёмники. Нашли обрыв проводки, устранили быстро. Цены адекватные.",
		rating: 4,
		date: new Date("May 14, 2026"),
	},
	{
		name: "Татьяна",
		body: "Приехала с подозрением на перегрев. Проверили систему охлаждения, промыли радиатор. Всё работает идеально, спасибо!",
		rating: 5,
		date: new Date("May 6, 2026"),
	},
	{
		name: "Артём",
		body: "Локальная покраска крыла после неудачной парковки. Подобрали цвет идеально, даже стыка не видно. Мастеру респект.",
		rating: 5,
		date: new Date("May 11, 2026"),
	},
	{
		name: "Ирина",
		body: "Записалась на плановое ТО. Всё чётко по регламенту, лишних услуг не навязывали. Буду ездить сюда постоянно.",
		rating: 4,
		date: new Date("May 9, 2026"),
	},
	{
		name: "Павел",
		body: "Была проблема с зажиганием. Обратился сюда, сделали полную диагностику и заменили свечи с катушками. Заводится как часы.",
		rating: 5,
		date: new Date("May 4, 2026"),
	},
];

function App() {
	const { isAuthenticated, user } = useAuth();
	const introBlockRef = useRef<HTMLDivElement>(null);
	const serviceBlockRef = useRef<HTMLDivElement>(null);
	const reviewBlockRef = useRef<HTMLDivElement>(null);
	const ctaBlockRef = useRef<HTMLDivElement>(null);
	const location = useLocation();
	const navigate = useNavigate();
	const [isNavShown, setIsNavShown] = useState(false);

	const isMainPage = location.pathname === "/";
	const isAdminPage = location.pathname.startsWith("/admin");

	useEffect(() => {
		if (user?.role !== "admin" && isAdminPage) {
			navigate("/");
		}
	}, []);

	useEffect(() => {
		const el = serviceBlockRef.current;
		if (!el) return;
		const handleScroll = () => {
			const rect = el.getBoundingClientRect();
			setIsNavShown(
				rect.top <= 100 ||
					location.pathname === "/profile" ||
					location.pathname === "/auth" ||
					location.pathname === "/admin",
			);
		};
		handleScroll();
		if (isMainPage)
			window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [location.pathname, isMainPage]);

	const scrollToBlock = (
		blockType: "main" | "services" | "reviews" | "cta",
		e?: React.MouseEvent,
	) => {
		e?.preventDefault();
		e?.stopPropagation();
		let el: HTMLDivElement | null = null;
		switch (blockType) {
			case "cta":
				el = ctaBlockRef.current;
				break;
			case "reviews":
				el = reviewBlockRef.current;
				break;
			case "services":
				el = serviceBlockRef.current;
				break;
		}
		requestAnimationFrame(() => {
			const top = el
				? el.getBoundingClientRect().top + window.scrollY
				: 0;
			window.scrollTo({ top, behavior: "smooth" });
		});
	};

	return (
		<>
			<div className="fixed top-4 left-0 z-10 w-full flex justify-center items-center page-container">
				<NavigationPanel
					isMainPage={isMainPage}
					isAdminPage={isAdminPage}
					isNavShown={isNavShown}
					isToken={isAuthenticated}
					isAdmin={user?.role === "admin"}
					mainScroll={() => scrollToBlock("main")}
					servicesScroll={() => scrollToBlock("services")}
					reviewScroll={() => scrollToBlock("reviews")}
					ctaScroll={() => scrollToBlock("cta")}
				/>
			</div>
			<Routes>
				<Route
					path="/"
					element={
						<Main
							introBlockRef={introBlockRef}
							scrollToBlock={scrollToBlock}
							serviceBlockRef={serviceBlockRef}
							reviewBlockRef={reviewBlockRef}
							ctaBlockRef={ctaBlockRef}
						/>
					}
				/>
				<Route path="/profile" element={<ProfilePage />} />
				<Route path="/auth" element={<AuthForm />} />
				{/* <Route path="/admin/users" element={<AdminUsersPage />} /> */}

				<Route path="/admin" element={<AdminUsers />} />
				<Route path="/admin/users" element={<AdminUsers />} />
				<Route path="/admin/reviews" element={<AdminReviews />} />
				<Route path="/admin/requests" element={<AdminRequests />} />
			</Routes>
		</>
	);
}

export interface MainProps {
	scrollToBlock: (
		blockType: "main" | "services" | "reviews" | "cta",
		e?: React.MouseEvent,
	) => void;
	introBlockRef: React.RefObject<HTMLDivElement | null>;
	serviceBlockRef: React.RefObject<HTMLDivElement | null>;
	reviewBlockRef: React.RefObject<HTMLDivElement | null>;
	ctaBlockRef: React.RefObject<HTMLDivElement | null>;
}

function Main({
	introBlockRef,
	scrollToBlock,
	serviceBlockRef,
	reviewBlockRef,
	ctaBlockRef,
}: MainProps) {
	const backgroundImages = [
		"/bg/intro.jpg",
		"/bg/services.jpg",
		"/bg/reviews.jpg",
		"/bg/request.jpg",
	];
	return (
		<>
			<BackgroundCarousel
				images={backgroundImages}
				refs={[
					introBlockRef,
					serviceBlockRef,
					reviewBlockRef,
					ctaBlockRef,
				]}
			/>
			<Intro
				introBlockRef={introBlockRef}
				scrollToBlock={scrollToBlock}
			/>
			<Services
				serviceBlockRef={serviceBlockRef}
				serviceCards={serviceCards}
			/>
			<Reviews reviewBlockRef={reviewBlockRef} />
			<CTAForm ctaBlockRef={ctaBlockRef} />
			<Footer scrollToBlock={scrollToBlock} />
		</>
	);
}

export interface BackgroundCarouselProps {
	images: string[];
	refs: React.RefObject<HTMLDivElement | null>[];
}

export function BackgroundCarousel({ images, refs }: BackgroundCarouselProps) {
	const [activeIndex, setActiveIndex] = useState<number>(0);
	useEffect(() => {
		images.forEach((src) => {
			const img = new Image();
			img.src = src;
		});
	}, [images]);

	useEffect(() => {
		const handleTopScroll = () => {
			if (window.scrollY < 80 && activeIndex !== 0) {
				setActiveIndex(0);
			}
		};

		window.addEventListener("scroll", handleTopScroll, { passive: true });
		handleTopScroll();
		return () => window.removeEventListener("scroll", handleTopScroll);
	}, [activeIndex]);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				let bestIndex = 0;
				let bestScore = -1;

				entries.forEach((entry) => {
					const index = refs.findIndex(
						(ref) => ref.current === entry.target,
					);
					if (index === -1 || index === 0) return;

					if (entry.isIntersecting) {
						const rect = entry.target.getBoundingClientRect();
						const viewportCenter = window.innerHeight / 2;
						const elementCenter = rect.top + rect.height / 2;
						const centerBonus = Math.max(
							0,
							1 -
								Math.abs(viewportCenter - elementCenter) /
									viewportCenter,
						);
						const score =
							entry.intersectionRatio * 0.6 + centerBonus * 0.4;

						if (score > bestScore) {
							bestScore = score;
							bestIndex = index;
						}
					}
				});

				if (bestScore > 0.15 && bestIndex !== activeIndex) {
					setActiveIndex(bestIndex);
				}
			},
			{
				threshold: [0, 0.1, 0.25, 0.5],
				rootMargin: "-15% 0px -25% 0px",
			},
		);

		refs.slice(1).forEach((ref) => {
			if (ref.current) observer.observe(ref.current);
		});

		return () => observer.disconnect();
	}, [refs, activeIndex]);

	return (
		<div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
			{images.map((image, index) => {
				const isActive = index === activeIndex;
				const isTransitionBackup =
					!isActive && index === 0 && window.scrollY < 150;

				return (
					<div
						key={index}
						className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-opacity"
						style={{
							backgroundImage: `url(${image})`,
							opacity: isActive || isTransitionBackup ? 1 : 0,
							transition:
								"opacity 650ms cubic-bezier(0.4, 0, 0.2, 1)",
							zIndex: isActive ? 30 : 20,
						}}
						aria-hidden={!(isActive || isTransitionBackup)}
					/>
				);
			})}

			<div className="absolute inset-0 w-full bg-black h-screen pointer-events-none" />
		</div>
	);
}

export default App;
