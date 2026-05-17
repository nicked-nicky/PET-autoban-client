import { Car, Clock, MapPin, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { IconText } from "../atoms/IconText";
import { TextButton } from "../atoms/TextButton";
import { IconTextArray } from "../molecules/IconTextArray";

export interface FooterProps {
	scrollToBlock?: (
		blockType: "main" | "services" | "reviews" | "cta",
		e?: React.MouseEvent,
	) => void;
}

export function Footer({ scrollToBlock }: FooterProps) {
	const navigate = useNavigate();

	return (
		<>
			<div className="mt-30 py-16 h-fit min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-row flex-wrap justify-between items-center gap-10 bg-black">
				<IconTextArray label="Контактные данные" align="left">
					<IconText icon={<Car size={24} color="white" />}>
						Автомастерская “АВТО-Бан”
					</IconText>
					<IconText icon={<MapPin size={24} color="white" />}>
						г. Симферополь, ул. Автомобильная, зд. 10
					</IconText>
					<IconText icon={<Phone size={24} color="white" />}>
						<a href="tel:+79781234567">+7(978)-123-45-67</a>
					</IconText>
					<IconText icon={<Clock size={24} color="white" />}>
						Пн-Пт 08:00 - 20:00
					</IconText>
				</IconTextArray>
				{scrollToBlock && (
					<IconTextArray
						label="Переход по сайту"
						align="right"
						className=" @max-[1000px]:hidden"
					>
						<TextButton
							size="md"
							blur
							animate
							onClick={() => scrollToBlock("services")}
						>
							Услуги
						</TextButton>
						<TextButton
							size="md"
							blur
							animate
							onClick={() => scrollToBlock("reviews")}
						>
							Отзывы
						</TextButton>
						<TextButton
							size="md"
							blur
							animate
							onClick={() => scrollToBlock("cta")}
						>
							Оставить заявку
						</TextButton>
						<TextButton
							size="md"
							blur
							animate
							onClick={() => navigate("/profile")}
						>
							Личный кабинет
						</TextButton>
					</IconTextArray>
				)}
			</div>
			<div className="w-full bg-black pb-10">
				<p className="text-white/30 text-xs text-center">
					ООО “АВТО-Бан” 2015-2026. Все права защищены.
				</p>
			</div>
		</>
	);
}
