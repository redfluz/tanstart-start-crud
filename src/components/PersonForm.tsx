import { createForm } from "@tanstack/solid-form";
import { Show } from "solid-js";
import type { PersonInput } from "../lib/person";

interface PersonFormValues {
	name: string;
	age: string;
}

interface PersonFormProps {
	defaultValues?: Partial<PersonFormValues>;
	submitLabel: string;
	busy?: boolean;
	/** "inline" fits the create card; "stacked" is better inside dialogs. */
	layout?: "inline" | "stacked";
	onSubmit: (value: PersonInput) => Promise<void>;
	onCancel?: () => void;
}

const inputClass =
	"w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";

export function PersonForm(props: PersonFormProps) {
	const form = createForm(() => ({
		defaultValues: {
			name: props.defaultValues?.name ?? "",
			age: props.defaultValues?.age ?? "",
		} as PersonFormValues,
		onSubmit: async ({ value }) => {
			await props.onSubmit({ name: value.name.trim(), age: Number(value.age) });
			form.reset();
		},
	}));

	const isSubmitting = form.useSelector((state) => state.isSubmitting);
	const canSubmit = form.useSelector((state) => state.canSubmit);

	return (
		<form
			class={
				props.layout === "stacked"
					? "grid gap-4"
					: "grid gap-3 sm:grid-cols-[minmax(0,1fr)_8rem_auto]"
			}
			onSubmit={(event) => {
				event.preventDefault();
				event.stopPropagation();
				void form.handleSubmit();
			}}
		>
			<form.Field
				name="name"
				validators={{
					onChange: ({ value }) =>
						value.trim().length === 0 ? "Name is required." : undefined,
				}}
			>
				{(field) => (
					<label class="flex flex-col gap-1 text-xs font-medium text-slate-500">
						Name
						<input
							class={inputClass}
							placeholder="Ada Lovelace"
							value={field().state.value}
							onInput={(event) =>
								field().handleChange(event.currentTarget.value)
							}
							onBlur={field().handleBlur}
						/>
						<FieldError errors={field().state.meta.errors} />
					</label>
				)}
			</form.Field>

			<form.Field
				name="age"
				validators={{
					onChange: ({ value }) => {
						if (value.trim().length === 0) return "Age is required.";
						const age = Number(value);
						if (!Number.isInteger(age) || age < 0) return "Enter a valid age.";
						return undefined;
					},
				}}
			>
				{(field) => (
					<label class="flex flex-col gap-1 text-xs font-medium text-slate-500">
						Age
						<input
							class={`${inputClass} text-right`}
							inputmode="numeric"
							placeholder="36"
							value={field().state.value}
							onInput={(event) =>
								field().handleChange(event.currentTarget.value)
							}
							onBlur={field().handleBlur}
						/>
						<FieldError errors={field().state.meta.errors} />
					</label>
				)}
			</form.Field>

			<div
				class={
					props.layout === "stacked"
						? "flex items-center justify-end gap-2 pt-1"
						: "flex items-end gap-2"
				}
			>
				<Show when={props.onCancel}>
					{(cancel) => (
						<button
							type="button"
							class="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
							onClick={() => cancel()()}
						>
							Cancel
						</button>
					)}
				</Show>
				<button
					type="submit"
					disabled={!canSubmit() || isSubmitting() || props.busy}
					class="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
				>
					{isSubmitting() || props.busy ? "Saving…" : props.submitLabel}
				</button>
			</div>
		</form>
	);
}

function FieldError(props: { errors: Array<unknown> }) {
	return (
		<Show when={props.errors.length > 0}>
			<span class="text-[11px] font-normal text-rose-600">
				{props.errors.map(formatError).join(", ")}
			</span>
		</Show>
	);
}

function formatError(error: unknown): string {
	if (typeof error === "string") return error;
	if (error && typeof error === "object" && "message" in error) {
		return String(error.message);
	}
	return String(error);
}
