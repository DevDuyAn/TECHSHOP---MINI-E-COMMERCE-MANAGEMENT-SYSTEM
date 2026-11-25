import { getProducts } from "../api/productsApi.js"
import { getCategories } from "../api/categoriesApi.js"

export const getProductList = () => {
    return Promise.all([
        getProducts(),
        getCategories()
    ])
        .then(([products, categories]) => {
            return products.map(product => {
                const category = categories.find(category => {
                    return Number(category.id) === product.categoryId
                })

                return {
                    ...product,
                    categoryName: category?.name ?? "Không xác định"
                }
            })
        }
    )
}
