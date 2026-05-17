import { Check, Watch } from "lucide-react";

const statusMap = {
	pending: (
		<>
			<Watch color="white" size={28} />
			<p>В обработке</p>
		</>
	),
	confirmed: (
		<>
			<Check color="white" size={28} />
			<p>Обработан</p>
		</>
	),
};

export type RequestStatus = keyof typeof statusMap;

export default statusMap;
