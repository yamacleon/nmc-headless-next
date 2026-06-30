"use client";

import clsx from "clsx";
import { renderBlock } from "@/lib/blockrender";

type Props = {
  content?: string;
  blocks?: PageBlocks[];
  content_only?: boolean;
};

export function AppContent({ blocks, content_only }: Props) {
    if (!blocks?.length) {
        return <>No content</>;
    }

    const renderedBlocks = blocks.map((block, index) =>
        renderBlock(block, index)
    );

    return content_only ? (
        <div className={clsx("max-w-screen-xl mx-auto")}>
            {renderedBlocks}
        </div>
    ) : (
        <>{renderedBlocks}</>
    );
}