import { createContext, useContext } from "react"
import type { Dispatch } from "react"
import type { ProductAction, ProductState } from "./types"

type ShopContextValue = {
    state: ProductState,
    dispatch: Dispatch<ProductAction>
}

export const MyContext = createContext<ShopContextValue | null>(null)

export function useShopContext() {
    const context = useContext(MyContext)

    if (!context) {
        throw new Error("useShopContext must be used inside MyContext.Provider")
    }

    return context
}
