import { Heading } from "./heading";

type Block =
  | { type: "heading"; content: string }
  | { type: "paragraph"; content: string };

export function Column({ innerBlocks }: { innerBlocks?: Block[] }) {
  if (!innerBlocks) return null;

  return (
    <div className="column">
        {innerBlocks.map((block, i) => {
            switch (block.type) {
            case "heading":
                return <Heading key={i} content={block.content}/>

            case "paragraph":
                return <p key={i}>{block.content}</p>;
            }
        })}
    </div>
  );
}