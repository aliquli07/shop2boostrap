import type { ProductAction, ProductState } from "../types"

export const initialState: ProductState = {
    products:[],
    searchValue:'',
    sorting:'cheap'
}

export function reducer(state: ProductState, action: ProductAction): ProductState {
    if(action.type === "GET_PRODUCTS"){
        return {...state, products:action.payload}
    }else if(action.type === "GET_SEARCH_VALUE"){
        return {...state, searchValue:action.payload}
    }else if(action.type === "GET_SORTING_VALUE"){
        return {...state, sorting:action.payload}
    }else if(action.type === "CHANGE_PRODUCT"){
        const products = state.products.map((item) => item.id === action.payload.id ? action.payload : item)
        return {...state, products}
    }

    return state
}
