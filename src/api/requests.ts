import { api } from "./axios";

export interface CreateRequestPayload {
	name: string;
	phone: string;
	email?: string;
	problemDescription?: string;
	images?: File[];
}

export const createRequest = async (data: CreateRequestPayload) => {
	const formData = new FormData();
	formData.append("name", data.name);
	formData.append("phone", data.phone);
	if (data.email) formData.append("email", data.email);
	if (data.problemDescription)
		formData.append("problemDescription", data.problemDescription);
	if (data.images) {
		data.images.forEach((file) => formData.append("images", file));
	}

	const { data: res } = await api.post("/requests", formData, {
		headers: { "Content-Type": "multipart/form-data" },
	});
	return res;
};

export const deleteRequest = async (id: number) => {
	const { data: res } = await api.delete(`/requests/${id}`);
	return res;
};
