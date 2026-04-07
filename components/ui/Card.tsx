import Image from "next/image";

interface ProjectCardProps {
	image: string;
	headline: string;
	description: string;
	tags: string[];
	href?: string;
}

export default function Card({
	image,
	headline,
	description,
	tags,
	href = "#",
}: ProjectCardProps) {
	return (
		// <a
		// 	href={href}
		// 	className="group block w-full max-w-2xl rounded-2xl bg-[#372D36] border border-white/5 p-4 transition-all duration-300 hover:border-white/15 hover:shadow-[0_0_32px_rgba(139,92,246,0.12)] hover:-translate-y-0.5"
		// >
		// 	<div className="w-full flex">
		// 		{/* Thumbnail */}
		// 		<div className="relative w-30 md:w-40 shrink-0 overflow-hidden rounded-xl bg-white/5">
		// 			<Image
		// 				src={image}
		// 				alt={headline}
		// 				fill
		// 				className="object-cover transition-transform duration-500 group-hover:scale-105"
		// 			/>
		// 		</div>

		// 		{/* Content */}
		// 	</div>
		// 	{/* className="flex min-w-0 flex-col justify-center gap-1" */}
		// 	<div className="flex flex-col justify-between p-4 flex-1">
		// 		<div >
		// 			<h3 className="truncate font-semibold text-[#FDD6DD] text-[15px] leading-snug tracking-tight">
		// 				{headline}
		// 			</h3>
		// 			<p className="line-clamp-2 text-sm text-white/45 leading-relaxed">
		// 				{description}
		// 			</p>
		// 		</div>
		// 		{/* Divider */}
		// 		<div className="mt-3.5 mb-3 h-px w-full bg-gradient-to-r from-[#FDD6DD] via-white/5 to-transparent" />

		// 		{/* Tags */}
		// 		<div className="flex flex-wrap gap-1.5">
		// 			{tags.map((tag) => (
		// 				<span
		// 					key={tag}
		// 					className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/40 ring-1 ring-white/10 transition-colors duration-200 group-hover:text-white/60 group-hover:ring-white/20"
		// 				>
		// 					{tag}
		// 				</span>
		// 			))}
		// 		</div>
		// 	</div>

		// </a>

		<a
			href={href}
			className="group block w-full max-w-2xl rounded-xl bg-[#372D36] border border-white/5 transition-all duration-300 hover:border-white/15 hover:shadow-[0_0_32px_rgba(229,169,191,0.12)] hover:-translate-y-0.5 overflow-hidden"
		>
			<div className="flex">
				{/* LEFT IMAGE */}
				<div className="relative w-[120px] md:w-[160px] shrink-0 overflow-hidden bg-white/5">
					<Image
						src={image}
						alt={headline}
						fill
						className="object-cover transition-transform duration-500 group-hover:scale-105"
					/>
				</div>

				{/* RIGHT CONTENT */}
				<div className="flex flex-col justify-between p-4 flex-1">
					<div>
						<h3 className="font-[Sansation] text-white text-[18px] leading-snug">
							{headline}
						</h3>
						<p className="font-[Gilroy] line-clamp-2 text-[12px] text-[#FDD6DD] mt-1 tracking-widest">
							{description}
						</p>
					</div>

					{/* Divider */}
					<div className="my-3 h-px w-full bg-gradient-to-r from-[#FDD6DD] via-white/5 to-transparent" />

					{/* Tags */}
					<div className="flex flex-wrap gap-1.5">
						{tags.map((tag) => (
							<span
								key={tag}
								className="rounded-full bg-[#3C3C43] px-2.5 py-0.5 text-[11px] text-[#FDD6DD]/40 ring-1 ring-white/10"
							>
								{tag}
							</span>
						))}
					</div>
				</div>
			</div>
		</a>
	);
}
