import type { CharactersType } from "@/type/CharactersType"

type CardContentProps = Pick<CharactersType, "name" | "occupation" | "phrases">

const CardContent = ({ name, occupation, phrases }: CardContentProps) => {
	const phrase = phrases[0] ?? "No phrases found"
	const job = occupation ?? "No occupation found"

	return (
		<div className="px-4 pb-2 flex flex-col gap-2">
			<h1 className="text-2xl font-bold tracking-wide line-clamp-1">{name}</h1>
			<h6
				className="font-light line-clamp-1 text-muted-foreground text-sm md:text-base"
				title={job}
			>
				{job}
			</h6>
			<p
				className="font-normal text-muted-foreground border-t pt-2 line-clamp-3 leading-snug text-pretty text-sm md:text-base"
				title={phrase}
			>
				{phrase}
			</p>
		</div>
	)
}

export default CardContent
