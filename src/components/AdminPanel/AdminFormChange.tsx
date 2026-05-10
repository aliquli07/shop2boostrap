import { type FormEvent, useRef } from "react"
import type { PropsItem } from "../../types"
import { useShopContext } from "../../context"

function AdminFormChange({ product_name, product_price, product_description, url, id }: PropsItem) {
    const { dispatch } = useShopContext()
    const image = useRef<HTMLInputElement>(null)

    async function handleChange(ev: FormEvent<HTMLFormElement>) {
        ev.preventDefault()
        const formDataValues = new FormData(ev.currentTarget)
        const product: PropsItem = {
            product_name: String(formDataValues.get("product_name") ?? ""),
            product_description: String(formDataValues.get("product_description") ?? ""),
            product_price: String(formDataValues.get("product_price") ?? ""),
            url,
            id,
        }
        const file = image.current?.files?.[0];
        const formData = new FormData();

        if (file) {
            formData.append("file", file);
        }
        formData.append("data", JSON.stringify(product));

        if(file){
            const fileLoad = new FileReader()
            fileLoad.onload = (ev) => {
                const fileUrl = ev.target?.result

                if (typeof fileUrl === "string") {
                    dispatch({type:"CHANGE_PRODUCT", payload: {...product, url: fileUrl}})
                }
            };
            fileLoad.readAsDataURL(file);
        }else{
            dispatch({type:"CHANGE_PRODUCT", payload: product})
        }


        const res = await fetch(`http://localhost:5000/change-admin/${id}`, {
            method: "PUT",
            body: formData,
        });

        const result = await res.json();
        console.log(result);
    }
    return (
        <form className="border-top mt-4 pt-4 d-grid gap-3" onSubmit={handleChange}>
            <input className="form-control" ref={image} type="file" />
            <input className="form-control" type="text" name="product_name" defaultValue={product_name} placeholder="Product name" />
            <textarea className="form-control" name="product_description" defaultValue={product_description} placeholder="Product description" rows={3} />
            <input className="form-control" type="text" name="product_price" defaultValue={product_price} placeholder="Product price" />
            <button className="btn btn-success">Save Edit</button>
        </form>
    )
}

export default AdminFormChange
