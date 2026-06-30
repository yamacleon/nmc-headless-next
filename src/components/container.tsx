import { clsx } from 'clsx'

export function Container({
	className,
	children,
	containerId,
	isRounded=false,
	sideTight=false
}: {
	className?: string
	children?: React.ReactNode
	containerId?: string,
	isRounded?: boolean,
	sideTight?: boolean
}) {
	return (
		<div 
		id={containerId}
		className={clsx(className, 'max-w-screen-xl px-4 mx-auto', isRounded ? 'rounded-xl lg:rounded-4xl' : '', !sideTight ? 'mx-2' : '')}>
			{children}
		</div>
	)
}
