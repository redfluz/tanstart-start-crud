import { useMutation, useQuery, useQueryClient } from "@tanstack/solid-query";
import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, Show } from "solid-js";
import Swal from "sweetalert2";
import { EditPersonDialog } from "../components/EditPersonDialog";
import { PeopleTable } from "../components/PeopleTable";
import { PersonForm } from "../components/PersonForm";
import type { Person, PersonInput } from "../lib/person";
import {
	createPerson,
	deletePerson,
	fetchPeople,
	updatePerson,
} from "../lib/person-api";

export const Route = createFileRoute("/people")({ component: PeoplePage });

const peopleQueryKey = ["people"];

function PeoplePage() {
	const queryClient = useQueryClient();
	const [editing, setEditing] = createSignal<Person | null>(null);

	const peopleQuery = useQuery(() => ({
		queryKey: peopleQueryKey,
		queryFn: fetchPeople,
		// Relative fetches don't work during SSR (Node fetch needs an absolute URL).
		// The page is an admin CRUD screen, so let the browser fetch after hydration.
		enabled: typeof window !== "undefined",
	}));

	const invalidatePeople = () =>
		queryClient.invalidateQueries({ queryKey: peopleQueryKey });

	const createMutation = useMutation(() => ({
		mutationFn: createPerson,
		onSuccess: async () => {
			await invalidatePeople();
			toast("success", "Created!", "Record created successfully.");
		},
		onError: (error) => toast("error", "Create failed", error.message),
	}));

	const updateMutation = useMutation(() => ({
		mutationFn: (variables: { personId: number; input: PersonInput }) =>
			updatePerson(variables.personId, variables.input),
		onSuccess: async () => {
			setEditing(null);
			await invalidatePeople();
			toast("success", "Updated!", "Record updated.");
		},
		onError: (error) => toast("error", "Update failed", error.message),
	}));

	const deleteMutation = useMutation(() => ({
		mutationFn: deletePerson,
		onSuccess: async () => {
			await invalidatePeople();
			toast("success", "Deleted!", "Record deleted.");
		},
		onError: (error) => toast("error", "Delete failed", error.message),
	}));

	async function handleDelete(person: Person) {
		const confirmed = await Swal.fire({
			title: "Delete this person?",
			text: `${person.name} (${person.age}) cannot be restored.`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: "Delete",
			cancelButtonText: "Cancel",
			confirmButtonColor: "#e11d48",
			cancelButtonColor: "#64748b",
			reverseButtons: true,
		});

		if (confirmed.isConfirmed) {
			deleteMutation.mutate(person.personId);
		}
	}

	return (
		<div class="space-y-6">
			<section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
				<div class="mb-4 flex flex-wrap items-center justify-between gap-2">
					<div>
						<h1 class="text-xs font-semibold uppercase tracking-wide text-slate-500">
							Add person
						</h1>
						<p class="mt-1 text-sm text-slate-500">
							TanStack Form + a TanStack Query mutation.
						</p>
					</div>
					<span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
						{peopleQuery.data?.length ?? 0} total
					</span>
				</div>
				<PersonForm
					submitLabel="New"
					busy={createMutation.isPending}
					onSubmit={async (value) => {
						await createMutation.mutateAsync(value);
					}}
				/>
			</section>

			<section class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
				<Show when={peopleQuery.isPending}>
					<p class="px-5 py-10 text-center text-sm text-slate-500">
						Loading people…
					</p>
				</Show>

				<Show when={peopleQuery.isError}>
					<div class="flex flex-col items-center gap-3 px-5 py-10 text-center">
						<p class="text-sm text-rose-600">
							{(peopleQuery.error as Error).message}
						</p>
						<button
							type="button"
							class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
							onClick={() => peopleQuery.refetch()}
						>
							Try again
						</button>
					</div>
				</Show>

				<Show when={peopleQuery.data}>
					{(data) => (
						<PeopleTable
							data={data()}
							onEdit={(person) => setEditing(person)}
							onDelete={handleDelete}
						/>
					)}
				</Show>
			</section>

			<EditPersonDialog
				person={editing()}
				busy={updateMutation.isPending}
				onClose={() => setEditing(null)}
				onSubmit={async (personId, input) => {
					await updateMutation.mutateAsync({ personId, input });
				}}
			/>
		</div>
	);
}

function toast(icon: "success" | "error", title: string, text?: string): void {
	void Swal.fire({
		toast: true,
		position: "top-end",
		timer: 2400,
		timerProgressBar: true,
		showConfirmButton: false,
		icon,
		title,
		text,
	});
}
