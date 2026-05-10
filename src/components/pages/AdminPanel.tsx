import { useEffect } from "react"
import { useShopContext } from "../../context"
import { fetchProduct } from "../../reducer/fetchs"
import AdminList from "../AdminPanel/AdminList"
import type { SortingValue } from "../../types"

function AdminPanel() {
  const { state, dispatch } = useShopContext()
  const { products, sorting, searchValue } = state

  useEffect(() => {
    fetchProduct(dispatch)
  }, [dispatch])

  const filtered = searchValue === '' ? products
    : products.filter((item) => item.product_name.toLowerCase().startsWith(searchValue.toLowerCase()))

  const sorted = [...filtered].sort((a, b) => sorting === "cheap"
    ? Number(a.product_price) - Number(b.product_price)
    : Number(b.product_price) - Number(a.product_price))

  return (
    <main className="catalog container py-5">
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">Admin Panel</h1>
          <p className="text-secondary mb-0">Edit shop products</p>
        </div>
        <div className="d-flex flex-column flex-sm-row gap-3">
          <input
            className="form-control"
            onChange={(ev) => dispatch({ type: "GET_SEARCH_VALUE", payload: ev.target.value })}
            type="text"
            placeholder="Search"
            name="search"
          />
          <select
            className="form-select"
            onChange={(ev) => dispatch({ type: "GET_SORTING_VALUE", payload: ev.target.value as SortingValue })}
            name="sorting"
          >
            <option value="cheap">Cheap first</option>
            <option value="expensive">Expensive first</option>
          </select>
        </div>
      </div>
      <AdminList products={sorted} />
    </main>
  )
}

export default AdminPanel
