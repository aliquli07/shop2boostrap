import { useState } from "react"
import type { PropsItem } from "../../types"
import AdminFormChange from "./AdminFormChange"

function AdminItem({ product_name, product_price, product_description, url, id }: PropsItem) {
    const [formVisible, setFormVisible] = useState(false)

    return (
        <li className="col-12 col-md-6 col-xl-4">
            <article className="card h-100 border-0 shadow-sm product-card">
                <img className="card-img-top product-image" src={url} alt={product_name} />
                <div className="card-body d-flex flex-column">
                    <h2 className="h5 card-title fw-bold">{product_name}</h2>
                    <p className="card-text text-secondary flex-grow-1">{product_description}</p>
                    <p className="fs-5 fw-semibold">{product_price}</p>
                    <div className="d-flex gap-2">
                        <button className="btn btn-primary" onClick={() => setFormVisible(!formVisible)}>Edit</button>
                        <button className="btn btn-outline-danger">Delete</button>
                    </div>
                    {formVisible && <AdminFormChange
                    product_name={product_name}
                    product_price={product_price}
                    product_description={product_description}
                    url={url}
                    id={id}/>}
                </div>
            </article>
        </li>
    )
}

export default AdminItem
