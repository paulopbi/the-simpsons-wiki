import type { CharactersType } from "@/type/CharactersType"

type CardContentProps = Pick<CharactersType, "name" | "occupation" | "phrases">

const CardContent = ({ name, occupation, phrases }: CardContentProps) => {
	const phrase = phrases[0] ?? "No phrases found"
	return (
		<div className="px-4 pb-2 flex flex-col gap-2">
			<h1 className="text-2xl font-bold tracking-wide text-primary-foreground line-clamp-1">
				{name}
			</h1>
			<h6 className="line-clamp-1 text-muted-foreground text-sm md:text-base">
				{occupation}
			</h6>
			<p
				className="line-clamp-3 leading-snug text-pretty text-sm md:text-base"
				title={phrase}
			>
				{phrase}
			</p>
		</div>
	)
}

export default CardContent
