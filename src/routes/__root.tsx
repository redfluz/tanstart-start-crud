import { type QueryClient, QueryClientProvider } from "@tanstack/solid-query";
import { SolidQueryDevtools } from "@tanstack/solid-query-devtools";
import {
	createRootRouteWithContext,
	HeadContent,
	Link,
	Outlet,
	Scripts,
} from "@tanstack/solid-router";
import { TanStackRouterDevtools } from "@tanstack/solid-router-devtools";
import { Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";
import styleCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
	{
		head: () => ({
			meta: [
				{ charSet: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{ title: "TanStack CRUD" },
			],
			links: [{ rel: "stylesheet", href: styleCss }],
		}),
		shellComponent: RootComponent,
		errorComponent: ({ error }) => (
			<div class="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
				<p class="font-semibold">Something went wrong</p>
				<p class="mt-1">{error.message}</p>
			</div>
		),
	},
);

const navLinkClass =
	"block rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100";
const activeLinkClass = "bg-emerald-50 text-emerald-700 hover:bg-emerald-50";

function RootComponent() {
	const context = Route.useRouteContext();

	return (
		<QueryClientProvider client={context().queryClient}>
			<html lang="en">
				<head>
					<HydrationScript />
					<HeadContent />
				</head>
				<body class="min-h-screen bg-slate-100 text-slate-800 antialiased">
					<Suspense>
						<header class="border-b border-slate-200 bg-white">
							<nav class="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
								<Link to="/" class="text-sm font-semibold text-slate-900">
									tanstack-crud-full
								</Link>
								<ul class="flex items-center gap-1 text-sm">
									<li>
										<Link
											to="/"
											class={navLinkClass}
											activeProps={{ class: activeLinkClass }}
										>
											Home
										</Link>
									</li>
									<li>
										<Link
											to="/people"
											class={navLinkClass}
											activeProps={{ class: activeLinkClass }}
										>
											People
										</Link>
									</li>
								</ul>
							</nav>
						</header>

						<main class="mx-auto w-full max-w-5xl px-4 py-8">
							<Outlet />
						</main>

						<footer class="border-t border-slate-200 bg-white">
							<div class="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 text-xs text-slate-500">
								<span>
									TanStack Start · SolidJS · TanStack Query / Table / Form
								</span>
								<a
									class="transition hover:text-slate-700"
									href="https://tanstack.com/start"
									target="_blank"
									rel="noreferrer"
								>
									Docs
								</a>
							</div>
						</footer>

						<TanStackRouterDevtools />
						<SolidQueryDevtools />
					</Suspense>
					<Scripts />
				</body>
			</html>
		</QueryClientProvider>
	);
}
