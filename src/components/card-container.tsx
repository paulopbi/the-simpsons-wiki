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
				<div className="min-h-dvh grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 my-8 place-items-center items-stretch">
					{data?.map((char) => (
						<Card
							className="max-w-[278px] min-h-fit shadow-md p-0 hover:-translate-y-4 transition-transform"
							key={char.id}
						>
							<CardImage {...char} />
							<CardContent {...char} />
						</Card>
					))}
				</div>
			)}
		</>
	)
}

export default CardContainer
