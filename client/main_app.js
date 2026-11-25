import { getProductList } from "./services/productServices.js"
import { renderProducts } from "./render.js"
import { createProduct, deleteProduct, updateProduct } from "./api/productsApi.js"
import { createOrder, deleteOrder, getOrders, updateOrder } from "./api/ordersApi.js"
import { createReview, getReviews } from "./api/reviewsApi.js"
import { getUsers } from "./api/usersApi.js"

// Tham chiếu các phần tử giao diện trong index.html
const allProductsButton = document.getElementById("all_products")
const addProductButton = document.getElementById("add_product")
const productFormSection = document.getElementById("product_form_section")
const productFormTitle = document.getElementById("product_form_title")
const productForm = document.getElementById("product_form")
const saveProductButton = document.getElementById("save_product")
const cancelProductFormButton = document.getElementById("cancel_product_form")
const listProducts = document.getElementById("list_products")
const filterCategory_Buttons = document.querySelectorAll("[data-filter='category']")
const filterInStock_Buttons = document.querySelectorAll(
    "[data-filter='stock'][data-value='in-stock']")
const filterOutOfStock_Buttons = document.querySelectorAll(
    "[data-filter='stock'][data-value='out-of-stock']")
const minPriceInput = document.getElementById("min_price")
const maxPriceInput = document.getElementById("max_price")
const applyPriceFilterButton = document.getElementById("apply_price_filter")
const sortPrice_Asc = document.querySelector("[data-sort='price-asc']")
const sortPrice_Desc = document.querySelector("[data-sort='price-desc']")
const sortName_Asc = document.querySelector("[data-sort='name-asc']")
const sortName_Desc = document.querySelector("[data-sort='name-desc']")
const searchInput = document.getElementById("search_input")
const searchButton = document.getElementById("search_button")
const cartElement = document.getElementById("cart_product")
const ordersButton = document.getElementById("orders_button")
const shoppingView = document.getElementById("shopping_view")
const ordersView = document.getElementById("orders_view")
const reviewModal = document.getElementById("review_modal")
const reviewModalContent = document.getElementById("review_modal_content")

// State của ứng dụng và danh sách Product đang hiển thị
let products = []
let cart = []
let orders = []
let reviews = []
let users = []
let editingProductId = null
let currentView = "products"
let displayedProducts = []

// Render Product List và tiện ích an toàn hóa nội dung review
const renderProductList = productList => {
    displayedProducts = productList
    renderProducts(productList, reviews)
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[character]))

// Dựng modal xem và gửi đánh giá cho một Product
const renderReviewModal = productId => {
    const product = products.find(item => String(item.id) === String(productId))
    if (!product) return

    const productReviews = reviews.filter(review => String(review.productId) === String(product.id))
    const averageRating = productReviews.length
        ? productReviews.reduce((sum, review) => sum + Number(review.rating), 0) / productReviews.length
        : 0
    const reviewCards = productReviews.map(review => {
        const reviewer = users.find(user => String(user.id) === String(review.userId))
        const reviewerName = reviewer?.name ?? `Khách hàng #${review.userId}`
        return `
            <article class="review_card">
                <div class="review_card_header">
                    <strong>${escapeHtml(reviewerName)}</strong>
                    <span class="rating_stars">${"★".repeat(Number(review.rating))}${"☆".repeat(5 - Number(review.rating))}</span>
                </div>
                <p>${escapeHtml(review.comment)}</p>
                ${review.createdAt ? `<time>${escapeHtml(new Date(review.createdAt).toLocaleDateString("vi-VN"))}</time>` : ""}
            </article>`
    }).join("")
    const demoUserName = users.find(user => String(user.id) === "1")?.name ?? "An"

    reviewModalContent.innerHTML = `
        <div class="review_modal_header">
            <div>
                <p class="review_eyebrow">Đánh giá sản phẩm</p>
                <h2 id="review_product_title">${escapeHtml(product.name)}</h2>
                <p class="review_summary"><span class="rating_stars">${"★".repeat(Math.round(averageRating))}${"☆".repeat(5 - Math.round(averageRating))}</span> ${productReviews.length ? `${averageRating.toFixed(1)} · ${productReviews.length} đánh giá` : "Chưa có đánh giá"}</p>
            </div>
            <button type="button" class="review_close_button" data-review-action="close" aria-label="Đóng">×</button>
        </div>
        <section class="review_list" aria-label="Nhận xét của khách hàng">
            ${reviewCards || '<p class="muted review_empty">Chưa có nhận xét. Hãy là người đầu tiên đánh giá sản phẩm này.</p>'}
        </section>
        <form id="review_form" class="review_form">
            <h3>Viết đánh giá</h3>
            <p class="demo_review_note">Bản thử nghiệm đang gửi đánh giá dưới tên ${escapeHtml(demoUserName)}.</p>
            <input type="hidden" name="product_id" value="${product.id}">
            <label for="review_rating">Số sao</label>
            <select id="review_rating" name="rating" required>
                <option value="5">5 sao — Rất hài lòng</option>
                <option value="4">4 sao — Hài lòng</option>
                <option value="3">3 sao — Bình thường</option>
                <option value="2">2 sao — Chưa hài lòng</option>
                <option value="1">1 sao — Không hài lòng</option>
            </select>
            <label for="review_comment">Nhận xét</label>
            <textarea id="review_comment" name="comment" maxlength="500" placeholder="Chia sẻ trải nghiệm của bạn..." required></textarea>
            <button type="submit" class="primary_button">Gửi đánh giá</button>
        </form>`

    if (!reviewModal.open) reviewModal.showModal()
}

const money = amount => `${Number(amount).toLocaleString("vi-VN")} ₫`

// Render Cart từ state hiện tại
const renderCart = () => {
    const items = cart.map(item => `
        <article class="cart_item">
            <h3>${item.name}</h3>
            <p>Giá: ${money(item.price)}</p>
            <p>Tồn kho: ${item.stock}</p>
            <p>Trạng thái: ${item.stock > 0 ? "Còn hàng" : "Hết hàng"}</p>
            ${item.stock <= 0 ? '<p class="out_of_stock">Hết hàng</p>' : ""}
            <div class="quantity_controls">
                <button type="button" data-cart-action="decrease" data-id="${item.id}" aria-label="Giảm">−</button>
                <span>Số lượng: ${item.quantity}</span>
                <button type="button" data-cart-action="increase" data-id="${item.id}" aria-label="Tăng">+</button>
                <button type="button" data-cart-action="remove" data-id="${item.id}" class="remove_cart_item">Xóa</button>
            </div>
        </article>`).join("")

    cartElement.innerHTML = `
        <h2>Giỏ hàng <span class="cart_count">(${cart.reduce((sum, item) => sum + item.quantity, 0)})</span></h2>
        <div class="cart_items">${items || '<p class="muted">Giỏ hàng đang trống.</p>'}</div>
        <button type="button" id="checkout_button" class="primary_button" ${cart.length ? "" : "disabled"}>Đặt hàng</button>`
}

// Render danh sách Order, item và tổng tiền
const renderOrders = () => {
    const total = orders.reduce((sum, order) => sum + (order.totalAmount ?? order.items.reduce((subtotal, item) => subtotal + item.priceAtPurchase * item.quantity, 0)), 0) // Nullish
    const newestFirstOrders = [...orders].sort((a, b) => {
        const dateDifference = new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0)
        return dateDifference || Number(b.id) - Number(a.id)
    })
    const orderCards = newestFirstOrders.map(order => {
        const orderTotal = order.totalAmount ?? order.items.reduce((sum, item) => sum + item.priceAtPurchase * item.quantity, 0)
        const lines = order.items.map((item, itemIndex) => {
            const currentProduct = products.find(product => String(product.id) === String(item.productId))
            const productName = item.name ?? currentProduct?.name ?? `Sản phẩm #${item.productId}`
            const stock = item.stockAtPurchase ?? currentProduct?.stock
            const stockStatus = item.stockStatusAtPurchase ?? (stock === undefined ? "Không rõ" : stock > 0 ? "Còn hàng" : "Hết hàng")
            return `
                <li class="order_item">
                    <img src="./img/pc_it.jpg" alt="${item.name ?? `Sản phẩm #${item.productId}`}">
                    <div class="order_item_info">
                        <strong class="order_product_name">${productName}</strong>
                        <div class="order_item_facts">
                            <span class="order_item_price">Giá: ${money(item.priceAtPurchase)}</span>
                            <span>Tồn kho: ${stock ?? "Không rõ"}</span>
                            <span class="order_stock_status ${stockStatus === "Hết hàng" ? "out_of_stock" : "in_stock"}">${stockStatus}</span>
                            <span class="order_quantity">Số lượng: ${item.quantity}</span>
                        </div>
                    </div>
                    <button type="button" class="remove_order_item" data-order-action="remove-item" data-order-id="${order.id}" data-item-index="${itemIndex}">Xóa</button>
                </li>`
        }).join("")
        return `<article class="order_card">
            <div class="order_heading"><h3>Đơn hàng #${order.id}</h3><span>${order.status ?? "Đã đặt"}</span></div>
            <p class="order_date">Ngày đặt: ${order.createdAt ?? ""}</p>
            <ul>${lines}</ul>
            <strong class="order_total">Tổng đơn: ${money(orderTotal)}</strong>
        </article>`
    }).join("")

    ordersView.innerHTML = `
        <div class="orders_heading"><h2>Đơn hàng của bạn</h2><button type="button" id="back_products">Tất cả sản phẩm</button></div>
        <div class="orders_list">${orderCards || '<p class="muted">Chưa có đơn hàng nào.</p>'}</div>
        <div class="orders_summary"><strong>Tổng tiền: ${money(total)}</strong><button type="button" id="buy_button" class="primary_button" ${orders.length ? "" : "disabled"}>Mua hàng</button></div>`
}

const showToast = message => {
    const toast = document.createElement("div")
    toast.className = "toast_message"
    toast.textContent = message
    document.body.append(toast)
    window.setTimeout(() => toast.remove(), 2600)
}

// Chuyển từ Orders về Product List
const showProductsView = () => {
    currentView = "products"
    ordersView.hidden = true
    shoppingView.hidden = false
    renderProductList(products)
}

const showOrdersView = () => {
    currentView = "orders"
    shoppingView.hidden = true
    ordersView.hidden = false
}

const loadProducts = () => {
    return getProductList()
        .then(data => {
            products = data
            renderProductList(products)
        })
}

// Hiển thị và xử lý form thêm / sửa Product
const showCreateForm = () => {
    editingProductId = null
    productForm.reset()
    productFormTitle.textContent = "Thêm sản phẩm"
    saveProductButton.textContent = "Thêm sản phẩm"
    productFormSection.hidden = false
}

const showEditForm = product => {
    editingProductId = product.id
    productForm.elements.product_name.value = product.name
    productForm.elements.category_id.value = product.categoryId
    productForm.elements.price.value = product.price
    productForm.elements.stock.value = product.stock
    productForm.elements.image.value = product.image
    productForm.elements.description.value = product.description
    productForm.elements.specifications.value = JSON.stringify(
        product.specifications ?? {},
        null,
        2
    )
    productFormTitle.textContent = "Sửa sản phẩm"
    saveProductButton.textContent = "Lưu thay đổi"
    productFormSection.hidden = false
    productFormSection.scrollIntoView({ behavior: "smooth", block: "start" })
    productForm.elements.product_name.focus({ preventScroll: true })
}

const hideProductForm = () => {
    editingProductId = null
    productForm.reset()
    productFormSection.hidden = true
}

// Lấy dữ liệu của sản phẩm từ form
const getProductDataFromForm = () => {
    return {
        name: productForm.elements.product_name.value.trim(),
        categoryId: Number(productForm.elements.category_id.value),
        price: Number(productForm.elements.price.value),
        stock: Number(productForm.elements.stock.value),
        image: productForm.elements.image.value.trim(),
        description: productForm.elements.description.value.trim(),
        specifications: JSON.parse(productForm.elements.specifications.value)
    }
}

addProductButton.addEventListener("click", showCreateForm)

cancelProductFormButton.addEventListener("click", hideProductForm)

productForm.addEventListener("submit", event => {
    event.preventDefault()
    let productData

    try {
        productData = getProductDataFromForm()
    } catch {
        alert("Thông số kỹ thuật phải đúng định dạng JSON.")
        return
    }

    const saveRequest = editingProductId === null
        ? createProduct(productData)
        : updateProduct(editingProductId, productData)

    saveRequest
        .then(() => {
            hideProductForm()
            return loadProducts()
        })
        .catch(error => alert(`Không thể lưu sản phẩm: ${error.message}`))
})

// Event Product: sửa, xóa, thêm vào Cart hoặc mở Reviews
listProducts.addEventListener("click", event => {
    const actionButton = event.target.closest("[data-action]")
    if (!actionButton) return
    const { action, id: productId } = actionButton.dataset

    if (action === "reviews") {
        renderReviewModal(productId)
        return
    }

    if (action === "edit") {
        const product = products.find(item => String(item.id) === productId)
        if (product) showEditForm(product)
    }

    if (action === "delete") {
        deleteProduct(productId)
            .then(() => loadProducts())
            .catch(error => alert(`Không thể xóa sản phẩm: ${error.message}`))
    }

    if (action === "add_cart") {
        const product = products.find(item => String(item.id) === productId)
        if (!product) return
        const existing = cart.find(item => String(item.id) === String(product.id))
        if (existing) existing.quantity += 1
        else cart.unshift({ ...product, quantity: 1 }) // Thêm sp vào đầu mảng
        renderCart()
    }
})

// Đóng modal khi nhấn nút đóng hoặc vùng nền
reviewModal.addEventListener("click", event => {
    if (event.target === reviewModal || event.target.closest('[data-review-action="close"]')) {
        reviewModal.close()
    }
})

// Gửi review lên API rồi cập nhật điểm trung bình
reviewModalContent.addEventListener("submit", event => {
    if (event.target.id !== "review_form") return
    event.preventDefault()
    const form = event.target
    const comment = form.elements.comment.value.trim()
    if (!comment) {
        form.elements.comment.focus()
        return
    }

    const submitButton = form.querySelector('[type="submit"]')
    submitButton.disabled = true
    const review = {
        userId: 1,
        productId: Number(form.elements.product_id.value),
        rating: Number(form.elements.rating.value),
        comment,
        createdAt: new Date().toISOString()
    }

    createReview(review).then(savedReview => {
        reviews.unshift(savedReview)
        renderProductList(displayedProducts)
        renderReviewModal(review.productId)
        reviewModalContent.querySelector("#review_comment")?.focus({ preventScroll: true })
    }).catch(error => {
        submitButton.disabled = false
        alert(`Không thể gửi đánh giá: ${error.message}`)
    })
})

// Điều chỉnh số lượng hoặc xóa sản phẩm trong Cart
cartElement.addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]")
    if (!button) return
    const item = cart.find(entry => String(entry.id) === button.dataset.id)
    if (!item) return
    if (button.dataset.cartAction === "increase") item.quantity += 1
    if (button.dataset.cartAction === "decrease") item.quantity = Math.max(1, item.quantity - 1)
    if (button.dataset.cartAction === "remove") cart = cart.filter(entry => String(entry.id) !== button.dataset.id)
    renderCart()
})

// Checkout: kiểm tra tồn kho, tạo Order rồi làm trống Cart
cartElement.addEventListener("click", event => {
    if (event.target.id !== "checkout_button" || cart.length === 0) return
    const invalidItem = cart.find(item => item.stock <= 0 || item.quantity > item.stock)
    if (invalidItem) {
        alert(invalidItem.stock <= 0
            ? `Sản phẩm "${invalidItem.name}" đã hết hàng. Không thể đặt hàng.`
            : `Sản phẩm "${invalidItem.name}" không đủ tồn kho cho số lượng đã chọn.`)
        return
    }

    const order = {
        userId: 1,
        status: "pending",
        createdAt: new Date().toISOString(),
        totalAmount: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        items: cart.map(item => ({
            productId: item.id,
            name: item.name,
            quantity: item.quantity,
            priceAtPurchase: item.price,
            stockAtPurchase: item.stock,
            stockStatusAtPurchase: item.stock > 0 ? "Còn hàng" : "Hết hàng"
        }))
    }
    createOrder(order).then(savedOrder => {
        orders.unshift(savedOrder)
        cart = []
        renderCart()
        renderOrders()
        showToast("Đặt hàng thành công")
    }).catch(error => alert(`Không thể tạo đơn hàng: ${error.message}`))
})

// Tải và hiển thị danh sách Orders
ordersButton.addEventListener("click", () => {
    showOrdersView()
    getOrders().then(data => {
        orders = data
        renderOrders()
    }).catch(error => {
        renderOrders()
        alert(`Không thể tải đơn hàng: ${error.message}`)
    })
})

// Xóa sản phẩm khỏi Order hoặc quay lại Product List
ordersView.addEventListener("click", event => {
    const removeButton = event.target.closest('[data-order-action="remove-item"]') // .closest: Từ phần tử hiện tại, tìm phần tử gần nhất khớp với selector được truyền vào.
    if (removeButton) {
        // Handle remove in the capture phase so it cannot fall through to any
        // navigation handler attached elsewhere in the page.
        event.preventDefault()
        event.stopImmediatePropagation()
        removeButton.disabled = true
        const scrollPosition = window.scrollY
        const order = orders.find(item => String(item.id) === removeButton.dataset.orderId)
        if (!order) return

        const updatedItems = order.items.filter((_, index) => index !== Number(removeButton.dataset.itemIndex)) // tạo mảng updatedItems mới, gồm các sản phẩm trong đơn hàng ngoại trừ sản phẩm vừa nhấn Xóa
        const saveChanges = updatedItems.length === 0
            ? deleteOrder(order.id)
            : updateOrder(order.id, {
                items: updatedItems,
                totalAmount: updatedItems.reduce((sum, item) => sum + item.priceAtPurchase * item.quantity, 0)
            })

        saveChanges.then(() => {
            if (updatedItems.length === 0) orders = orders.filter(item => String(item.id) !== String(order.id))
            else {
                order.items = updatedItems
                order.totalAmount = updatedItems.reduce((sum, item) => sum + item.priceAtPurchase * item.quantity, 0)
            }
            showOrdersView()
            renderOrders()
            ordersView.setAttribute("tabindex", "-1")
            ordersView.focus({ preventScroll: true })
            requestAnimationFrame(() => window.scrollTo(0, scrollPosition))
        }).catch(error => {
            removeButton.disabled = false
            showOrdersView()
            ordersView.setAttribute("tabindex", "-1")
            ordersView.focus({ preventScroll: true })
            requestAnimationFrame(() => window.scrollTo(0, scrollPosition))
            alert(`Không thể xóa sản phẩm khỏi đơn hàng: ${error.message}`)
        })
        return
    }

    if (event.target.closest("#back_products")) {
        showProductsView()
        return
    }
    if (event.target.closest("#buy_button")) showToast("Mua hàng thành công")
}, true)

// Điều hướng về Product List
allProductsButton.addEventListener("click", () => {
    showProductsView()
})

// Lọc Product theo Category, tồn kho hoặc khoảng giá
filterCategory_Buttons.forEach(button => {
    button.addEventListener("click", () => {
        const categoryId = Number(button.dataset.value)
        const filteredCtg_Products = products.filter(product => {
            return product.categoryId === categoryId
        })

        renderProductList(filteredCtg_Products)
    })
})

filterInStock_Buttons.forEach(button => {
    button.addEventListener("click", () => {
        const filterInStock_Products = products.filter(
            product => product.stock > 0     
        )

        renderProductList(filterInStock_Products)
    })
})

filterOutOfStock_Buttons.forEach(button => {
    button.addEventListener("click", () => {
        const filterOutOfStock_Products = products.filter(
            product => product.stock <= 0     
        )

        renderProductList(filterOutOfStock_Products)
    })
})

applyPriceFilterButton.addEventListener("click", () => {
    const minPrice = minPriceInput.value === ""
        ? -Infinity
        : Number(minPriceInput.value)

    const maxPrice = maxPriceInput.value === ""
        ? Infinity
        : Number(maxPriceInput.value)

    if (minPrice > maxPrice) {
        alert("Giá tối thiểu không được lớn hơn giá tối đa")
        return
    }

    const filteredPrice_Products = products.filter(product => {
        return product.price >= minPrice && product.price <= maxPrice
    })

    renderProductList(filteredPrice_Products)
})

// Sắp xếp Product theo giá hoặc tên
sortPrice_Asc.addEventListener("click", () => {
    const sortedAsc_Products = [...products].sort((a, b) => a.price - b.price)

    renderProductList(sortedAsc_Products)
})

sortPrice_Desc.addEventListener("click", () => {
    const sortedDesc_Products = [...products].sort((a, b) => b.price - a.price)

    renderProductList(sortedDesc_Products)
})

sortName_Asc.addEventListener("click", () => {
    const sortedNameAsc_Products = [...products].sort((a, b) => {
        return a.name.localeCompare(b.name)
    })

    renderProductList(sortedNameAsc_Products)
})

sortName_Desc.addEventListener("click", () => {
    const sortedNameDesc_Products = [...products].sort((a, b) => {
        return b.name.localeCompare(a.name)
    })

    renderProductList(sortedNameDesc_Products)
})

// Tìm Product theo tên, mô tả hoặc Category
searchButton.addEventListener("click", () => {
    const keyword = searchInput.value.trim().toLowerCase()

    const searchedProducts = products.filter(product => {
        return product.name.toLowerCase().includes(keyword)
            || product.description.toLowerCase().includes(keyword)
            || product.categoryName.toLowerCase().includes(keyword)
    })

    renderProductList(searchedProducts)
})

// Khởi tạo giao diện và tải dữ liệu khi mở trang
renderCart()
getOrders().then(data => { orders = data }).catch(() => { orders = [] })
loadProducts()
getReviews().then(data => {
    reviews = data
    renderProductList(displayedProducts)
}).catch(error => console.error(`Không thể tải đánh giá: ${error.message}`))
getUsers().then(data => { users = data }).catch(error => console.error(`Không thể tải người dùng: ${error.message}`))
