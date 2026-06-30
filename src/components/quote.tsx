import clsx from "clsx";
import Link from "next/link";
import {renderBlock} from '@/lib/blockrender';

type Props = {
  content?: string,
  innerBlocks: PageBlocks
}
export function Quote({ innerBlocks }: Props){
    return (
        <blockquote className="text-xl italic font-semibold tracking-tight text-heading">
            {innerBlocks ? (
				innerBlocks.map((block: PageBlocks, index: number) => renderBlock(block, index))
			) : (
				<>No content</>
			)}
        </blockquote>
    )
}
