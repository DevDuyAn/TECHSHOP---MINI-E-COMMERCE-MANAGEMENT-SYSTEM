import { get } from "./clientApi.js"

export const getUsers = () => {
    return get("/users")
}
