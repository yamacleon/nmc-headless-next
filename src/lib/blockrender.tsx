import { Hero } from "@/components/hero";
//import { MediaText } from "@/components/columns";
import { Columns } from "@/components/columns";
import { Column } from "@/components/column";
import { Heading } from "@/components/heading";
import { Quote } from "@/components/quote";

export function renderBlock(block: PageBlocks, key: number){
    //console.log('block key: ', block.type,':', key)
    switch(block.type){
        case 'hero':
            const heroAttributes = block.attributes;
                return <Hero 
                        key={key}
                        darkText={heroAttributes.textColor === 'light' ? false : true}
                        isCenter={heroAttributes.alignment && heroAttributes.alignment === 'center' ? true : false}
                        isFullHeight={heroAttributes.fullHeight && heroAttributes.fullHeight === 'yes' ? true : false}
                        heroBackground={heroAttributes.heroBackground}
                        heading={heroAttributes.heroHeading}
                        heroImage={heroAttributes.heroImage}
                        heroContent={heroAttributes.heroContent}
                        buttons={heroAttributes.buttons}
                    />
            break;
        case 'columns':
            const columnsAttributes = block.attributes;
                return <Columns
                        key={key}
                        innerBlocks={block.inner_blocks}
                        numberOfColumns={columnsAttributes.numberOfColumns}
                    />
            break;
        case 'column':
                return <Column key={key} innerBlocks={block.inner_blocks}/>
            break;
        case "heading":
                const hAttributes = block.attributes;
                return <Heading key={key} content={block.content} as={block.level} alignment={hAttributes.alignment}/>
            break;
        case "paragraph":
                return <p key={key} className="columns">{block.content}</p>;
            break;
        case "core/quote":
                return <Quote key={key} innerBlocks={block.inner_blocks}/>
            break;
        default:
            break;
    }
}