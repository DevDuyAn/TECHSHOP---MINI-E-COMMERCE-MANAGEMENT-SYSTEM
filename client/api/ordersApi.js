import { get, patch, post, remove } from "./clientApi.js"

export const getOrders = () => {
    return get("/orders")
}

export const createOrder = order => 
    post("/orders", order)
export const updateOrder = (id, order) => 
    patch(`/orders/${id}`, order)
export const deleteOrder = id => 
    remove(`/orders/${id}`)
