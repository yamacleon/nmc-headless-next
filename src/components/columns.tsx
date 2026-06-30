import clsx from "clsx";
import { Container } from "./container";
import {renderBlock} from '@/lib/blockrender';

type Props = {
  content?: string,
  innerBlocks: PageBlocks,
   numberOfColumns?: 1 | 2 | 3 | 4 | 5 | 6;
}

const columnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
};
export function Columns({ innerBlocks, numberOfColumns = 4 }: Props){
    const columnClass = columnClasses[numberOfColumns as keyof typeof columnClasses] ?? 'grid-cols-4';
    
    return (
        <Container className={clsx('columns grid gap-4 min-h-[150px] items-center', columnClass)}>
            {innerBlocks ? (
				innerBlocks.map((block: PageBlocks, index: number) => renderBlock(block, index))
			) : (
				<>No content</>
			)}
        </Container>
    )
}
