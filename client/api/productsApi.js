import { get, patch, post, remove } from "./clientApi.js"

export const getProducts = () => {
    return get("/products")
}

export const createProduct = product => 
    post("/products", product)

export const updateProduct = (id, product) => 
    patch(`/products/${id}`, product)

export const deleteProduct = id => 
    remove(`/products/${id}`)
