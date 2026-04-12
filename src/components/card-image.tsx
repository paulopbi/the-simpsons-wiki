import type { CharactersType } from "@/type/CharactersType"

type CardImageProps = Pick<CharactersType, "portrait_path" | "name" | "id">

const CardImage = ({ portrait_path, name, id }: CardImageProps) => {
	return (
		<div className="bg-accent overflow-hidden relative h-65">
			<div className="absolute left-2 top-4 flex items-center justify-between gap-2">
				<sup className="text-muted-foreground text-sm pl-2 font-medium">
					# {id}
				</sup>
			</div>

			<img
				src={`https://cdn.thesimpsonsapi.com/500${portrait_path}`}
				alt={name}
				className="size-full aspect-square object-cover object-center"
			/>
		</div>
	)
}

export default CardImage
