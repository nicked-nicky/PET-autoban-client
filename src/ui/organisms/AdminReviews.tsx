// src/ui/organisms/AdminReviews.tsx
import { Plus, Star, Trash2, User2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
	createAdminReview,
	deleteAdminReview,
	getAdminReviews,
	updateAdminReview,
	type AdminReview,
} from "../../api/admin";
import { HeaderWithSub } from "../atoms/HeaderWithSub";
import { IconButton } from "../atoms/IconButton";
import { ReviewPreview } from "../atoms/ReviewPreview";
import { TextButton } from "../atoms/TextButton";
import { ButtonArray } from "../molecules/ButtonArray";

type Rating = 0 | 1 | 2 | 3 | 4 | 5;

// ✅ Single form state object - batched updates, minimal re-renders
interface FormState {
	name: string;
	body: string;
	rating: Rating;
}

const INITIAL_FORM: FormState = { name: "", body: "", rating: 5 };

export function AdminReviews() {
	const [reviews, setReviews] = useState<AdminReview[]>([]);
	const [selectedId, setSelectedId] = useState<number | null>(null);
	const [form, setForm] = useState<FormState>(INITIAL_FORM);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<string | null>(null);

	// ✅ Refs for DOM access only (no state sync)
	const nameRef = useRef<HTMLInputElement>(null);
	const bodyRef = useRef<HTMLTextAreaElement>(null);

	// ✅ Memoized data fetch - runs once on mount
	const fetchReviews = useCallback(async () => {
		try {
			const data = await getAdminReviews();
			setReviews(data);
		} catch {
			setError("Не удалось загрузить отзывы");
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchReviews();
	}, [fetchReviews]);

	// ✅ Single handler for all form field updates - prevents multiple state setters
	const updateForm = useCallback((updates: Partial<FormState>) => {
		setForm((prev) => ({ ...prev, ...updates }));
	}, []);

	// ✅ Load review data into form + refs when selecting
	const handleSelectReview = useCallback((review: AdminReview) => {
		setSelectedId(review.id);
		setForm({
			name: review.name,
			body: review.body,
			rating: review.rating,
		});

		// Sync refs for direct DOM access if needed
		if (nameRef.current) nameRef.current.value = review.name;
		if (bodyRef.current) bodyRef.current.value = review.body;

		setError(null);
		setSuccess(null);
	}, []);

	// ✅ Reset form to initial state
	const handleReset = useCallback(() => {
		setSelectedId(null);
		setForm(INITIAL_FORM);
		if (nameRef.current) nameRef.current.value = "";
		if (bodyRef.current) bodyRef.current.value = "";
		setError(null);
		setSuccess(null);
	}, []);

	// ✅ Submit handler - reads from state (not refs) for consistency
	const handleSubmit = useCallback(
		async (e: React.FormEvent) => {
			e.preventDefault();

			const { name, body, rating } = form;
			if (!name.trim() || !body.trim()) {
				setError("Заполните имя и текст отзыва");
				return;
			}

			setError(null);
			setSuccess(null);

			try {
				if (selectedId) {
					await updateAdminReview(selectedId, { name, body, rating });
					setSuccess("Отзыв обновлён!");
				} else {
					await createAdminReview({ name, body, rating });
					setSuccess("Отзыв создан!");
				}
				handleReset();
				fetchReviews();
			} catch {
				setError("Ошибка при сохранении");
			}
		},
		[form, selectedId, handleReset, fetchReviews],
	);

	// ✅ Delete handler
	const handleDelete = useCallback(
		async (id: number) => {
			if (!confirm("Удалить этот отзыв?")) return;
			try {
				await deleteAdminReview(id);
				if (selectedId === id) handleReset();
				fetchReviews();
			} catch {
				alert("Не удалось удалить");
			}
		},
		[selectedId, handleReset, fetchReviews],
	);

	if (loading)
		return (
			<div className="text-white text-xl animate-pulse pt-30 px-60">
				Загрузка...
			</div>
		);

	return (
		<div className="scroll-mt-30 pt-30 min-[1400px]:px-60 @min-[1900px]:px-90 @max-[1400px]:px-30 @max-[1000px]:px-5 select-none flex flex-col justify-center items-start gap-13">
			<HeaderWithSub
				header="Управление отзывами"
				sub="Создание, редактирование и удаление"
			/>

			<div className="flex flex-row w-full gap-5">
				{/* LEFT: Preview List */}
				<div className="w-1/3 flex flex-col gap-3">
					<TextButton blur animate size="md" onClick={handleReset}>
						<Plus size={18} className="mr-2" /> Создать новый
					</TextButton>
					<div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto">
						{reviews.map((rev) => (
							<ReviewPreview
								key={rev.id}
								id={rev.id}
								name={rev.name}
								body={rev.body}
								rating={rev.rating}
								isSelected={selectedId === rev.id}
								onClick={() => handleSelectReview(rev)}
							/>
						))}
					</div>
				</div>

				{/* RIGHT: Form */}
				<div className="w-2/3 glass-panel p-7 flex flex-col gap-5">
					<div className="flex justify-between items-center">
						<span className="text-white text-lg font-bold">
							{selectedId
								? `Редактирование отзыва №${selectedId}`
								: "Создание нового отзыва"}
						</span>
						{selectedId && (
							<IconButton
								icon={<Trash2 color="white" size={20} />}
								blur
								size="sm"
								onClick={() => handleDelete(selectedId)}
							/>
						)}
					</div>

					<form
						onSubmit={handleSubmit}
						className="flex flex-col gap-5"
					>
						{/* Name Input */}
						<div className="fade-entry visible w-full p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl inline-flex flex-row justify-center items-center hover:border-white/40 hover:bg-white/20 active:bg-white/40 focus-within:bg-white/20">
							<User2 color="white" size={28} />
							<input
								ref={nameRef}
								type="text"
								placeholder="Имя автора"
								value={form.name}
								onChange={(e) =>
									updateForm({ name: e.target.value })
								}
								className="flex-1 self-stretch border-b border-white/25 placeholder:text-white/20 text-white/20 not-placeholder-shown:text-white focus:border-white/75 focus:outline-0 ml-2.5 text-xl outline-0 bg-transparent"
							/>
						</div>

						{/* Rating Selector - uses state for instant visual feedback */}
						<div className="fade-entry visible flex items-center gap-3">
							<span className="text-white/60 text-base">
								Рейтинг:
							</span>
							<div className="flex gap-1">
								{[1, 2, 3, 4, 5].map((star) => (
									<button
										key={star}
										type="button"
										onClick={() =>
											updateForm({
												rating: star as Rating,
											})
										}
										className={`p-1 hover:scale-110 transition-transform ${
											form.rating >= star
												? "text-white"
												: "text-white/40"
										}`}
										aria-label={`Рейтинг ${star}`}
									>
										<Star
											size={24}
											fill={
												form.rating >= star
													? "white"
													: "none"
											}
											color="white"
										/>
									</button>
								))}
							</div>
						</div>

						{/* Body Textarea */}
						<textarea
							ref={bodyRef}
							placeholder="Текст отзыва..."
							value={form.body}
							onChange={(e) =>
								updateForm({ body: e.target.value })
							}
							className="fade-entry visible w-full min-h-32 p-7 bg-white/10 rounded-[45px] outline-1 -outline-offset-1 outline-white/20 backdrop-blur-2xl text-white placeholder:text-white/20 text-xl resize-none leading-relaxed hover:border-white/40 hover:bg-white/20 active:bg-white/40 focus-within:bg-white/20"
						/>

						{/* Messages */}
						{error && (
							<div className="text-red-400 fade-entry visible">
								{error}
							</div>
						)}
						{success && (
							<div className="text-green-400 fade-entry visible">
								{success}
							</div>
						)}

						{/* Actions */}
						<ButtonArray>
							<TextButton
								blur
								onClick={handleSubmit}
								animate
								size="lg"
							>
								{selectedId
									? "Обновить отзыв"
									: "Создать отзыв"}
							</TextButton>
							{selectedId && (
								<TextButton
									blur
									size="lg"
									onClick={handleReset}
								>
									Отмена
								</TextButton>
							)}
						</ButtonArray>
					</form>
				</div>
			</div>
		</div>
	);
}
