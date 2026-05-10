import type { PropsItem } from "../../types"

function CatalogItem({ product_name, product_price, product_description, url }: PropsItem) {
    return (
        <li className="col-12 col-md-6 col-lg-4">
            <article className="card h-100 border-0 shadow-sm product-card">
                <img className="card-img-top product-image" src={url} alt={product_name} />
                <div className="card-body d-flex flex-column">
                    <h2 className="h5 card-title fw-bold">{product_name}</h2>
                    <p className="card-text text-secondary flex-grow-1">{product_description}</p>
                    <p className="fs-5 fw-semibold mb-0">{product_price}</p>
                </div>
            </article>
        </li>
    )
}

export default CatalogItem
