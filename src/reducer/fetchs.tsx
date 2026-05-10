import { productsArr } from "../data"
import type { ProductAction } from "../types"
import type { Dispatch } from "react"

export async function fetchProduct(dispatch: Dispatch<ProductAction>) {
    dispatch({type:"GET_PRODUCTS", payload:productsArr})
 }
