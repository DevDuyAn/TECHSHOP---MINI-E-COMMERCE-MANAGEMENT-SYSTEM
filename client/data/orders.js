const orders = [
    {
        id: 5001,
        userId: 1,
        status: "completed",
        createdAt: "2026-09-01",
        shipping: {
            receiverName: "An",
            address: {
                city: "Ha Noi",
                district: "Thanh Xuan",
                detail: "12 Nguyen Trai"
            }
        },
        items: [
            {
                productId: 101,
                quantity: 1,
                priceAtPurchase: 25000000
            },
            {
                productId: 103,
                quantity: 2,
                priceAtPurchase: 1500000
            }
        ]
    },
    {
        id: 5002,
        userId: 2,
        status: "completed",
        createdAt: "2026-09-03",
        shipping: {
            receiverName: "Minh",
            address: {
                city: "Ha Noi",
                district: "Cau Giay",
                detail: "25 Tran Thai Tong"
            }
        },
        items: [
            {
                productId: 105,
                quantity: 1,
                priceAtPurchase: 9000000
            },
            {
                productId: 107,
                quantity: 2,
                priceAtPurchase: 2200000
            }
        ]
    },
    {
        id: 5003,
        userId: 1,
        status: "pending",
        createdAt: "2026-09-05",
        shipping: {
            receiverName: "An",
            address: {
                city: "Ha Noi",
                district: "Thanh Xuan",
                detail: "12 Nguyen Trai"
            }
        },
        items: [
            {
                productId: 109,
                quantity: 1,
                priceAtPurchase: 1800000
            },
            {
                productId: 110,
                quantity: 2,
                priceAtPurchase: 1200000
            }
        ]
    },
    {
        id: 5004,
        userId: 3,
        status: "cancelled",
        createdAt: "2026-09-06",
        shipping: {
            receiverName: "Lan",
            address: {
                city: "Ha Noi",
                district: "Dong Da",
                detail: "8 Chua Lang"
            }
        },
        items: [
            {
                productId: 104,
                quantity: 1,
                priceAtPurchase: 700000
            }
        ]
    },
    {
        id: 5005,
        userId: 4,
        status: "completed",
        createdAt: "2026-09-08",
        shipping: {
            receiverName: "Nam",
            address: {
                city: "Hai Phong",
                district: "Le Chan",
                detail: "18 Le Loi"
            }
        },
        items: [
            {
                productId: 102,
                quantity: 1,
                priceAtPurchase: 18000000
            },
            {
                productId: 106,
                quantity: 1,
                priceAtPurchase: 4500000
            }
        ]
    },
    {
        id: 5006,
        userId: 5,
        status: "completed",
        createdAt: "2026-09-09",
        shipping: {
            receiverName: "Hoa",
            address: {
                city: "Da Nang",
                district: "Hai Chau",
                detail: "30 Bach Dang"
            }
        },
        items: [
            {
                productId: 108,
                quantity: 1,
                priceAtPurchase: 3200000
            },
            {
                productId: 103,
                quantity: 1,
                priceAtPurchase: 1500000
            },
            {
                productId: 109,
                quantity: 1,
                priceAtPurchase: 1800000
            }
        ]
    },
    {
        id: 5007,
        userId: 2,
        status: "pending",
        createdAt: "2026-09-10",
        shipping: {
            receiverName: "Minh",
            address: {
                city: "Ha Noi",
                district: "Cau Giay",
                detail: "25 Tran Thai Tong"
            }
        },
        items: [
            {
                productId: 110,
                quantity: 1,
                priceAtPurchase: 1200000
            },
            {
                productId: 107,
                quantity: 1,
                priceAtPurchase: 2200000
            }
        ]
    },
    {
        id: 5008,
        userId: 1,
        status: "completed",
        createdAt: "2026-09-11",
        shipping: {
            receiverName: "An",
            address: {
                city: "Ha Noi",
                district: "Thanh Xuan",
                detail: "12 Nguyen Trai"
            }
        },
        items: [
            {
                productId: 105,
                quantity: 1,
                priceAtPurchase: 9000000
            },
            {
                productId: 108,
                quantity: 1,
                priceAtPurchase: 3200000
            }
        ]
    }
]

export default orders;