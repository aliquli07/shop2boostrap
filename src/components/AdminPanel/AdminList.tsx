import AdminItem from "./AdminItem"
import type { PropsItem } from "../../types"

type AdminListProps = {
    products: PropsItem[]
}

function AdminList({products}: AdminListProps) {
    return (
        <ul className="row g-4">{products.map((item) => <AdminItem key={item.id} {...item}/>)}</ul>
    )
}

export default AdminList
