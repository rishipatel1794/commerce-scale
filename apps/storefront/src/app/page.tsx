import Link from 'next/link';

export default function Home() {
	return (
		<>
			<header className="border-b border-slate-200 bg-white">
				<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
					<Link
						aria-label="CommerceScale storefront home"
						className="text-lg font-semibold tracking-tight text-slate-950"
						href="/"
					>
						CommerceScale
					</Link>
					<span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">
						Store
					</span>
				</div>
			</header>
			<main
				aria-labelledby="storefront-title"
				className="mx-auto grid min-h-[calc(100vh-4.25rem)] max-w-6xl content-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] lg:px-8"
			>
				<section>
					<p className="text-sm font-semibold tracking-wide text-blue-700 uppercase">
						CommerceScale Store
					</p>
					<h1
						className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl"
						id="storefront-title"
					>
						A thoughtful shopping experience starts here.
					</h1>
					<p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
						This customer storefront is ready for its foundation. Product discovery and
						shopping features will be added in their own steps.
					</p>
				</section>
				<aside
					aria-label="Storefront status"
					className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
				>
					<p className="text-sm font-semibold text-blue-700">Customer storefront</p>
					<h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-950">
						A clean slate for customers
					</h2>
					<p className="mt-3 text-sm leading-6 text-slate-600">
						Catalog browsing, cart and checkout features will be built separately.
					</p>
				</aside>
			</main>
		</>
	);
}
