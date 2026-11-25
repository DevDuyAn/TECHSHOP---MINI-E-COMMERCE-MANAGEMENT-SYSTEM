import { get, post } from "./clientApi.js"

export const getReviews = () => {
    return get("/reviews")
}

export const createReview = review => post("/reviews", review)
