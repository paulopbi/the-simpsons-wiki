import type { CharactersType } from "@/type/CharactersType"
import CardContent from "./card-content"
import CardImage from "./card-image"
import { Card } from "./ui/card"

type CardContainerProps = {
	data: CharactersType[]
}

const CardContainer = ({ data }: CardContainerProps) => {
	const hasData = data && data.length > 0
	const notFound = data.length === 0

	return (
		<>
			{hasData && (
				<div className="flex flex-wrap justify-center items-stretch gap-10 mt-8">
					{data?.map((char) => (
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
			{notFound && (
				<p className="text-center text-2xl font-bold text-muted-foreground mt-8">
					No characters found
				</p>
			)}
		</>
	)
}

export default CardContainer
