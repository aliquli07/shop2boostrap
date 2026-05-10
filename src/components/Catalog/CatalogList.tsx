import CatalogItem from "./CatalogItem"
import type { PropsItem } from "../../types"

type CatalogListProps = {
    products: PropsItem[]
}

function CatalogList({products}: CatalogListProps) {
    return (
        <ul className="row g-4">{products.map((item) => <CatalogItem key={item.id} {...item}/>)}</ul>
    )
}

export default CatalogList
