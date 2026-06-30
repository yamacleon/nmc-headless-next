type NavProps = {
  className?: string;
  children?: React.ReactNode;
  id?: string;
};

type PageBlocks =
  | HeroBlock
  | ColumnsBlock
  | ColumnBlock
  | HeadingBlock
  | ParagraphBlock;
