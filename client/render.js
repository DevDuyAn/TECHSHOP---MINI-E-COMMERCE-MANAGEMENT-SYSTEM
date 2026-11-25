// Render products
export const renderProducts = (products, reviews = []) => {

    const listProducts = document.getElementById("list_products")
    const emptyProducts = document.getElementById("empty_products")

    if (products.length === 0) {
        listProducts.innerHTML = ""
        emptyProducts.textContent = "Không tìm thấy sản phẩm phù hợp."
        return
    }

    emptyProducts.textContent = ""

    const htmls = products.map(product => {

        const stockStatus = product.stock > 0
            ? "Còn hàng"
            : "Hết hàng"
        const specificationRows = Object.entries(product.specifications ?? {})
            .map(([name, value]) => `<p>${name}: ${value}</p>`)
            .join("")
        const productReviews = reviews.filter(review => String(review.productId) === String(product.id))
        const averageRating = productReviews.length
            ? productReviews.reduce((sum, review) => sum + Number(review.rating), 0) / productReviews.length
            : 0
        const ratingDisplay = productReviews.length
            ? `<span class="rating_stars" aria-label="${averageRating.toFixed(1)} trên 5 sao">${"★".repeat(Math.round(averageRating))}${"☆".repeat(5 - Math.round(averageRating))}</span><span>${averageRating.toFixed(1)} · ${productReviews.length} đánh giá</span>`
            : `<span class="no_rating">Chưa có đánh giá</span>`

        return `
            <div class="product">
                <div class="product_top">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product_summary">
                        <h2>${product.name}</h2>
                        <div class="product_rating">${ratingDisplay}</div>
                        <p>Category: ${product.categoryName}</p>
                        <p>Giá: ${product.price}</p>
                        <p>Tồn kho: ${product.stock}</p>
                        <p>Trạng thái: ${stockStatus}</p>
                    </div>
                </div>

                <div class="product_details">
                    <p class="product_description">Mô tả: ${product.description}</p>
                    <div class="specifications">
                        <h3>Thông số kỹ thuật</h3>
                        ${specificationRows || "<p>Không có thông số kỹ thuật.</p>"}
                    </div>
                </div>

                <div class="product_actions">
                    <button data-action="edit" data-id="${product.id}">Sửa</button>
                    <button data-action="delete" data-id="${product.id}">Xóa</button>
                    <button data-action="add_cart" data-id="${product.id}">Thêm vào giỏ hàng</button>
                    <button data-action="reviews" data-id="${product.id}">Xem / viết đánh giá</button>
                </div>
            </div>
        `
    })

    listProducts.innerHTML = htmls.join("")
}
