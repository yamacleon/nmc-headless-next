import clsx from 'clsx';

type HeadingProps = {
  content?: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  alignment?: 'left';
};

const headingSizes = {
  h1: 'text-5xl sm:text-6xl',
  h2: 'text-4xl sm:text-5xl',
  h3: 'text-3xl sm:text-4xl',
  h4: 'text-2xl sm:text-3xl',
  h5: 'text-xl sm:text-2xl',
  h6: 'text-lg sm:text-xl',
};

const textAlignment = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
}

export function Heading({
  alignment = 'left',
  content,
  as: Element = 'h2',
  className,
  ...props
}: HeadingProps & React.ComponentPropsWithoutRef<'h1'>) {
    const renderElement = <Element
        {...props}
        className={clsx(
            headingSizes[Element],
            textAlignment[alignment],
            'font-bold tracking-tight text-[#243666] data-dark:text-white max-w-screen-xl mx-auto',
            className
        )}
        >
        {content}
        </Element>
    return (
        <>{renderElement}</>
    );
}