import Image from 'next/image'
import clsx from 'clsx'
import { Heading } from './heading'
import { Container } from './container'
import Link from 'next/link'

type CtaButtons = {
  url: string
  text: string
}
export function Hero({
	dark = false,
	darkText = false,
	isCenter = false,
	isFullHeight = false,
	heading,
	heroContent,
	heroImage='',
    heroBackground='',
	buttons=[]
}: {
  dark?: boolean
  darkText?: boolean
  isCenter?: boolean
  isFullHeight?: boolean
  className?: string
  heading?: string
  heroContent?: string
  heroImage?: string
  heroBackground?: string
  buttons?: []
}){
    console.log('buttons ', buttons);
    let parsedButtons: CtaButtons[] = []
	let bgImage = '';
    let heroBgClass = '';

	
    console.log('bg c ', heroBackground);

    if (heroBackground === 'image' && heroImage){
        heroBgClass = 'bg-transparent';

        if (heroImage){
            bgImage = "bg-center bg-no-repeat bg-gray-700 bg-blend-multiply";
        }
    } else{

        if (heroBackground === 'light'){
            heroBgClass = 'bg-white';
        } else {
            heroBgClass = 'bg-gray-900'
        }
    }

	try {
        if (typeof buttons === 'string') {
            parsedButtons = JSON.parse(buttons);
        }else if (typeof buttons === 'object') {
            parsedButtons = buttons;
        }
	} catch (error) {
		console.log('Hero No buttons')
	}
    const buttonsToRender = parsedButtons.length > 0 ? parsedButtons : []
    return (
        <section className={clsx('relative', heroBgClass)}>
            {heroImage && heroBackground === 'image' && (
				<div className={clsx(bgImage, "absolute inset-2 bottom-0 w-full left-0 bg-cover")} style={heroImage ? { backgroundImage: `url(${heroImage})` } : {}}></div>
			)}
            <Container className={clsx("relative lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12 py-8", isFullHeight ? "lg:min-h-[70vh]" : "", isCenter ? 'flex flex-col justify-center' : 'grid')}>
                <div className={clsx(isCenter ? 'mx-auto flex flex-col justify-center' : 'mr-auto place-self-center lg:col-span-7')}>
                    <div className={clsx(isCenter ? 'text-center' : '')}>
                        <Heading as='h1' className={clsx('max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl', !darkText ? 'text-white' : '')} content={heading} />
                        <p className={clsx("max-w-2xl mb-6 font-light lg:mb-8 md:text-lg lg:text-xl", darkText ? 'text-gray-500' : 'text-white')}>
                            {heroContent}
                        </p>
                    </div>
                    {buttonsToRender.length > 0 && (
						<div className={clsx('mt-5 flex items-center gap-x-6', isCenter ? 'justify-center' : '')}>
							{buttonsToRender.map((button, index) => (
                                <Link 
                                    key={index} href={button.url} 
                                    className={clsx('text-white bg-indigo-500 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none')}>
                                    {button.text}
                                </Link>
							))}
						</div>
					)}
                </div>                
            </Container>
        </section>
    )
}