import clsx from "clsx";
import Link from "next/link";
type MenuItem = {
    id: number;
    label: string;
    slug: string;
};
type Props = {
    items: MenuItem[];
    className?: string;
    navClass?: string;
};
export function Menu({ items, className, navClass }: Props){

    return (
        <nav className={clsx(navClass)}>
            <ul className={clsx(className)}>
                {items.map(item => (
                    item.slug && (
                        <li key={item.id}>
                            <Link href={item.slug}>{item.label}</Link>
                        </li>
                    )
                ))}
            </ul>
        </nav>
    )
}
