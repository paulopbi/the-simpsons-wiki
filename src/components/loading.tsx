const Loading = () => {
	return (
		<div className="flex items-center justify-center gap-2 py-10 min-w-full min-h-full absolute inset-0 z-10">
			<div className="h-3 w-3 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]"></div>
			<div className="h-3 w-3 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]"></div>
			<div className="h-3 w-3 animate-bounce rounded-full bg-primary"></div>
		</div>
	)
}

export default Loading
