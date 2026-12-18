import { Show } from "solid-js";
import type { Person, PersonInput } from "../lib/person";
import { PersonForm } from "./PersonForm";

interface EditPersonDialogProps {
	person: Person | null;
	busy?: boolean;
	onClose: () => void;
	onSubmit: (personId: number, value: PersonInput) => Promise<void>;
}

export function EditPersonDialog(props: EditPersonDialogProps) {
	return (
		<Show when={props.person} keyed>
			{(person) => (
				<div class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4 py-8 backdrop-blur-sm sm:items-center">
					<div
						class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
						role="dialog"
						aria-modal="true"
					>
						<div class="mb-4 flex items-center justify-between">
							<div>
								<h2 class="text-sm font-semibold text-slate-900">
									Edit person #{person.personId}
								</h2>
								<p class="text-xs text-slate-500">
									Update the name or age, then save.
								</p>
							</div>
							<button
								type="button"
								class="rounded-lg px-2 py-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
								onClick={props.onClose}
								aria-label="Close"
							>
								✕
							</button>
						</div>
						<PersonForm
							defaultValues={{ name: person.name, age: String(person.age) }}
							submitLabel="Save changes"
							layout="stacked"
							busy={props.busy}
							onSubmit={(value) => props.onSubmit(person.personId, value)}
							onCancel={props.onClose}
						/>
					</div>
				</div>
			)}
		</Show>
	);
}
