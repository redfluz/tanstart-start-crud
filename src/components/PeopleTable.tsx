import {
	columnFilteringFeature,
	createColumnHelper,
	createFilteredRowModel,
	createPaginatedRowModel,
	createSortedRowModel,
	createTable,
	filterFns,
	globalFilteringFeature,
	rowPaginationFeature,
	rowSortingFeature,
	sortFns,
	tableFeatures,
} from "@tanstack/solid-table";
import { createSignal, For, Show } from "solid-js";
import type { Person } from "../lib/person";

const features = tableFeatures({
	rowSortingFeature,
	columnFilteringFeature,
	globalFilteringFeature,
	rowPaginationFeature,
	sortedRowModel: createSortedRowModel(),
	filteredRowModel: createFilteredRowModel(),
	paginatedRowModel: createPaginatedRowModel(),
	sortFns,
	filterFns,
});

const columnHelper = createColumnHelper<typeof features, Person>();

interface PeopleTableProps {
	data: Person[];
	onEdit: (person: Person) => void;
	onDelete: (person: Person) => void;
}

export function PeopleTable(props: PeopleTableProps) {
	const [search, setSearch] = createSignal("");

	const columns = columnHelper.columns([
		columnHelper.accessor("personId", {
			header: "ID",
			cell: (info) => (
				<span class="font-mono text-xs text-slate-500">#{info.getValue()}</span>
			),
		}),
		columnHelper.accessor("name", {
			header: "Name",
			cell: (info) => (
				<span class="font-medium text-slate-800">{info.getValue()}</span>
			),
		}),
		columnHelper.accessor("age", {
			header: "Age",
			cell: (info) => <span class="tabular-nums">{info.getValue()}</span>,
		}),
		columnHelper.display({
			id: "actions",
			header: () => <span class="block text-right">Actions</span>,
			cell: (info) => (
				<div class="flex justify-end gap-2">
					<button
						type="button"
						class="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
						onClick={() => props.onEdit(info.row.original)}
					>
						Edit
					</button>
					<button
						type="button"
						class="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
						onClick={() => props.onDelete(info.row.original)}
					>
						Delete
					</button>
				</div>
			),
		}),
	]);

	const table = createTable({
		features,
		columns,
		get data() {
			return props.data;
		},
	});

	const pagination = () => table.atoms.pagination.get();

	return (
		<>
			<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
				<div class="flex items-center gap-2">
					<h2 class="text-xs font-semibold uppercase tracking-wide text-slate-500">
						People
					</h2>
					<span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
						{table.getFilteredRowModel().rows.length} shown
					</span>
				</div>
				<label class="flex items-center gap-2 text-xs font-medium text-slate-500">
					Search
					<input
						class="w-44 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
						placeholder="Name or age…"
						value={search()}
						onInput={(event) => {
							setSearch(event.currentTarget.value);
							table.setGlobalFilter(event.currentTarget.value);
						}}
					/>
				</label>
			</div>

			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-slate-200 text-sm">
					<thead class="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
						<For each={table.getHeaderGroups()}>
							{(headerGroup) => (
								<tr>
									<For each={headerGroup.headers}>
										{(header) => (
											<th
												class="px-5 py-3"
												onClick={header.column.getToggleSortingHandler()}
											>
												<span
													class={`inline-flex items-center gap-1 ${
														header.column.getCanSort()
															? "cursor-pointer select-none"
															: ""
													}`}
												>
													<table.FlexRender header={header} />
													<Show when={header.column.getIsSorted()}>
														{(direction) => (
															<span class="text-[10px] text-slate-400">
																{direction() === "asc" ? "▲" : "▼"}
															</span>
														)}
													</Show>
												</span>
											</th>
										)}
									</For>
								</tr>
							)}
						</For>
					</thead>
					<tbody class="divide-y divide-slate-100">
						<Show
							when={table.getRowModel().rows.length > 0}
							fallback={
								<tr>
									<td
										colspan={4}
										class="px-5 py-10 text-center text-sm text-slate-500"
									>
										No people found. Add one above.
									</td>
								</tr>
							}
						>
							<For each={table.getRowModel().rows}>
								{(row) => (
									<tr class="transition hover:bg-slate-50/70">
										<For each={row.getAllCells()}>
											{(cell) => (
												<td class="px-5 py-3">
													<table.FlexRender cell={cell} />
												</td>
											)}
										</For>
									</tr>
								)}
							</For>
						</Show>
					</tbody>
				</table>
			</div>

			<div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
				<div class="flex items-center gap-2">
					<span>
						Page {pagination().pageIndex + 1} of{" "}
						{Math.max(table.getPageCount(), 1)}
					</span>
					<select
						class="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-600"
						value={pagination().pageSize}
						onChange={(event) =>
							table.setPageSize(Number(event.currentTarget.value))
						}
					>
						<option value="5">5 / page</option>
						<option value="10">10 / page</option>
						<option value="20">20 / page</option>
					</select>
				</div>
				<div class="flex items-center gap-1.5">
					<button
						type="button"
						class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
						onClick={() => table.firstPage()}
						disabled={!table.getCanPreviousPage()}
					>
						First
					</button>
					<button
						type="button"
						class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
					>
						Previous
					</button>
					<button
						type="button"
						class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
					>
						Next
					</button>
					<button
						type="button"
						class="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
						onClick={() => table.lastPage()}
						disabled={!table.getCanNextPage()}
					>
						Last
					</button>
				</div>
			</div>
		</>
	);
}
