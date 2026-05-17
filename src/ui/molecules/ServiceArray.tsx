import { ServiceCard, type ServiceCardProps } from "../atoms/ServiceCard";

export interface ServiceArrayProps {
	cards: Array<ServiceCardProps>;
}

export function ServiceArray({ cards }: ServiceArrayProps) {
	return (
		<div className="w-full flex flex-row justify-center items-center flex-wrap gap-5">
			{cards.map((svc, i) => {
				return (
					<ServiceCard
						key={i}
						name={svc.name}
						desc={svc.desc}
						cost={svc.cost}
						icon={svc.icon}
						approximateDuration={svc.approximateDuration}
					/>
				);
			})}
		</div>
	);
}
