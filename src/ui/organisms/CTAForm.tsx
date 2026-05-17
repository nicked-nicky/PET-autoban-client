import type React from "react";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { Form } from "../molecules/Form";

export interface CTAFormProps {
	ctaBlockRef: React.RefObject<HTMLDivElement | null>;
}

export function CTAForm({ ctaBlockRef }: CTAFormProps) {
	return (
		<div
			ref={ctaBlockRef}
			className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13"
		>
			<HeaderWithSub
				header="Заявка"
				sub="Возникли вопросы, хотите уточнить стоимость и показать что необходимо, оставьте заявку, с вами свяжутся!"
			/>
			<Form />
		</div>
	);
}
