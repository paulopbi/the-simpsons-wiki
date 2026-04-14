import type { CharactersType } from "@/type/CharactersType"
import CardContent from "./card-content"
import CardImage from "./card-image"
import { Card } from "./ui/card"

type CardContainerProps = {
	data: CharactersType[]
}

const CardContainer = ({ data }: CardContainerProps) => {
	return (
		<>
			{data && (
				<div className="flex flex-wrap justify-center items-stretch gap-10 mt-8">
					{data.map((char) => (
						<Card
							className="w-[260px] shadow-md p-0 hover:-translate-y-4 transition-transform"
							key={char.id}
						>
							<CardImage {...char} />
							<CardContent {...char} />
						</Card>
					))}
				</div>
			)}

			{data.length === 0 && (
				<div className="flex justify-center items-center mt-10 text-muted-foreground">
					<p className="text-2xl font-bold">Character not found</p>
				</div>
			)}
		</>
	)
}

export default CardContainer
