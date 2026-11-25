import { get } from "./clientApi.js"

export const getCategories = () => {
    return get("/categories")
}