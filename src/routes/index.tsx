import { createFileRoute, Link } from "@tanstack/solid-router";

export const Route = createFileRoute("/")({ component: Home });

const cards = [
	{
		title: "TanStack Query",
		body: "Caching, loading/error states, and mutation-driven invalidation for the person API.",
	},
	{
		title: "TanStack Table",
		body: "Headless table with sorting, global filtering, pagination, and custom action cells.",
	},
	{
		title: "TanStack Form",
		body: "Validated create/edit forms with field-level errors and submit state.",
	},
];

function Home() {
	return (
		<div class="space-y-8">
			<section class="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
				<p class="text-xs font-semibold uppercase tracking-wide text-emerald-600">
					TanStack Start · SolidJS
				</p>
				<h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
					Person CRUD with the TanStack stack
				</h1>
				<p class="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
					The same person CRUD concept as the ASP.NET projects, rebuilt on
					TanStack Start with SolidJS, MariaDB/MySQL, and TanStack Query, Table
					and Form.
				</p>
				<Link
					to="/people"
					class="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
				>
					Open the CRUD page
				</Link>
			</section>

			<div class="grid gap-4 sm:grid-cols-3">
				{cards.map((card) => (
					<section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
						<h2 class="text-sm font-semibold text-slate-900">{card.title}</h2>
						<p class="mt-2 text-sm leading-6 text-slate-500">{card.body}</p>
					</section>
				))}
			</div>
		</div>
	);
}
