import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { ItalicText } from "../atoms/ItalicText";
import type { ServiceCardProps } from "../atoms/ServiceCard";
import { ServiceArray } from "../molecules/ServiceArray";

export interface ServicesProps {
	serviceBlockRef: React.RefObject<HTMLDivElement | null>;
	serviceCards: ServiceCardProps[];
}

export function Services({ serviceBlockRef, serviceCards }: ServicesProps) {
	return (
		<div
			ref={serviceBlockRef}
			className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13"
		>
			<HeaderWithSub
				header="Услуги и Цены"
				sub="Мы предлагаем высший сервис и список следующих услуг"
			/>
			<ServiceArray cards={serviceCards} />
			<ItalicText>
				*подробнее о ценах можно узнать на консультации
			</ItalicText>
		</div>
	);
}
