export type PropsItem = {
    product_name: string,
    product_price: number | string,
    product_description: string,
    url: string,
    id: number | string
}

export type SortingValue = "cheap" | "expensive"

export type ProductState = {
    products: PropsItem[],
    searchValue: string,
    sorting: SortingValue
}

export type ProductAction =
    | { type: "GET_PRODUCTS", payload: PropsItem[] }
    | { type: "GET_SEARCH_VALUE", payload: string }
    | { type: "GET_SORTING_VALUE", payload: SortingValue }
    | { type: "CHANGE_PRODUCT", payload: PropsItem }
