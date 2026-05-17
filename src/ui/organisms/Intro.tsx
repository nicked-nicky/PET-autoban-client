import { ChevronDown } from "lucide-react";
import { IconButton } from "../atoms/IconButton";
import { IntroText } from "../atoms/IntroText";
import { TextButton } from "../atoms/TextButton";
import { ButtonArray } from "../molecules/ButtonArray";

export interface IntroProps {
	introBlockRef: React.RefObject<HTMLDivElement | null>;
	scrollToBlock: (
		blockType: "main" | "services" | "reviews" | "cta",
		e?: React.MouseEvent,
	) => void;
}

export function Intro({ introBlockRef, scrollToBlock }: IntroProps) {
	return (
		<div
			className="gap-50 flex flex-col justify-between items-center h-fit min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none"
			ref={introBlockRef}
		>
			<div className="grow"></div>
			<IntroText label="АВТО-Бан" sub="Мастерская">
				Ремонт автомобилей <b>без</b> скрытых платежей и долгих
				ожиданий.
				<b>Оставьте заявку с фото</b> — получите диагностику и точную
				стоимость за 30 минут. Работаем с 2015 года.
			</IntroText>
			<ButtonArray>
				<IconButton
					icon={<ChevronDown size={28} color="white" />}
					blur
					animate
					onClick={() => scrollToBlock("services")}
				/>
				<TextButton blur animate onClick={() => scrollToBlock("cta")}>
					Оставить заявку
				</TextButton>
			</ButtonArray>
		</div>
	);
}
