const products = [
    {
        id: 101,
        name: "Laptop Pro 14",
        categoryId: 1,
        price: 25000000,
        stock: 5,
        description: "Laptop cao cap cho lap trinh va cong viec",
        image: "laptop-pro-14.jpg",
        specifications: {
            cpu: "Intel Core i7",
            ram: "16GB",
            storage: "512GB SSD"
        }
    },
    {
        id: 102,
        name: "Laptop Air 13",
        categoryId: 1,
        price: 18000000,
        stock: 8,
        description: "Laptop nho gon",
        image: "laptop-air-13.jpg",
        specifications: {
            cpu: "Intel Core i5",
            ram: "16GB",
            storage: "512GB SSD"
        }
    },
    {
        id: 103,
        name: "Mechanical Keyboard",
        categoryId: 2,
        price: 1500000,
        stock: 20,
        description: "Ban phim co",
        image: "keyboard.jpg",
        specifications: {
            switch: "Red",
            layout: "TKL"
        }
    },
    {
        id: 104,
        name: "Wireless Mouse",
        categoryId: 2,
        price: 700000,
        stock: 0,
        description: "Chuot khong day",
        image: "mouse.jpg",
        specifications: {
            dpi: 1600,
            connection: "Wireless"
        }
    },
    {
        id: 105,
        name: "4K Monitor",
        categoryId: 3,
        price: 9000000,
        stock: 4,
        description: "Man hinh 4K",
        image: "monitor-4k.jpg",
        specifications: {
            size: "27 inch",
            resolution: "3840x2160"
        }
    },
    {
        id: 106,
        name: "Full HD Monitor",
        categoryId: 3,
        price: 4500000,
        stock: 7,
        description: "Man hinh Full HD",
        image: "monitor-fhd.jpg",
        specifications: {
            size: "24 inch",
            resolution: "1920x1080"
        }
    },
    {
        id: 107,
        name: "Gaming Headphone",
        categoryId: 4,
        price: 2200000,
        stock: 10,
        description: "Tai nghe gaming",
        image: "headphone.jpg",
        specifications: {
            connection: "USB",
            microphone: true
        }
    },
    {
        id: 108,
        name: "Studio Headphone",
        categoryId: 4,
        price: 3200000,
        stock: 3,
        description: "Tai nghe studio",
        image: "studio-headphone.jpg",
        specifications: {
            connection: "3.5mm",
            microphone: false
        }
    },
    {
        id: 109,
        name: "Webcam Full HD",
        categoryId: 2,
        price: 1800000,
        stock: 6,
        description: "Webcam cho hoc online va hop truc tuyen",
        image: "webcam.jpg",
        specifications: {
            resolution: "1080p",
            microphone: true
        }
    },
    {
        id: 110,
        name: "USB-C Hub",
        categoryId: 2,
        price: 1200000,
        stock: 12,
        description: "Bo mo rong cong ket noi",
        image: "usb-hub.jpg",
        specifications: {
            ports: 7,
            connection: "USB-C"
        }
    }
]

export default products;