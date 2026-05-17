// src/api/admin.ts
import { api } from "./axios";

export interface AdminUser {
	id: number;
	email: string;
	firstName?: string;
	lastName?: string;
	role: "user" | "admin";
}
export interface AdminReview {
	id: number;
	rating: 0 | 1 | 2 | 3 | 4 | 5;
	body: string;
	name: string;
}
export interface AdminRequest {
	id: number;
	name: string;
	phone: string;
	email: string;
	problemDescription?: string;
	files?: string[];
	status: "pending" | "confirmed";
	createdAt: string;
}

// === USERS ===
export const getAdminUsers = async () => {
	const { data } = await api.get<{
		success: boolean;
		code: number;
		data: AdminUser[];
	}>("/admin/users");
	return data.data;
};
export const toggleUserRole = async (id: number) => {
	const { data } = await api.put(`/admin/users/${id}/role`);
	return data;
};
export const deleteAdminUser = async (id: number) => {
	const { data } = await api.delete(`/admin/users/${id}`);
	return data;
};

// === REVIEWS ===
export const getAdminReviews = async () => {
	const { data } = await api.get<{
		success: boolean;
		code: number;
		data: AdminReview[];
	}>("/admin/reviews");
	return data.data;
};
export const createAdminReview = async (data: {
	rating: number;
	body: string;
	name: string;
}) => {
	const { data: res } = await api.post("/admin/reviews", data);
	return res;
};
export const updateAdminReview = async (
	id: number,
	data: { rating?: number; body?: string; name?: string },
) => {
	const { data: res } = await api.put(`/admin/reviews/${id}`, data);
	return res;
};
export const deleteAdminReview = async (id: number) => {
	const { data: res } = await api.delete(`/admin/reviews/${id}`);
	return res;
};

// === REQUESTS ===
export const getAdminRequests = async () => {
	const { data } = await api.get<{
		success: boolean;
		code: number;
		data: AdminRequest[];
	}>("/requests", {
		params: { limit: 100, offset: 0 },
	});
	return data.data;
};
export const updateRequestStatus = async (
	id: number,
	status: "pending" | "confirmed",
) => {
	const { data: res } = await api.put(`/admin/requests/${id}/status`, {
		status,
	});
	return res;
};
export const deleteAdminRequest = async (id: number) => {
	const { data: res } = await api.delete(`/requests/${id}`);
	return res;
};
