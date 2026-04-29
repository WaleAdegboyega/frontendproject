export const products = [
    {
        id: 1,
        name: "Wireless Noise-Cancelling Headphones",
        category: "Electronics",
        price: 79.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
        description: "Premium sound quality with 30-hour battery life.",
        inStock: true,
    },
    {
        id: 2,
        name: "Running Sneakers",
        category: "Footwear",
        price: 54.99,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
        description: "Lightweight design for maximum performance.",
        inStock: true,
    },
    {
        id: 3,
        name: "Leather Crossbody Bag",
        category: "Bags",
        price: 39.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop",
        description: "Handcrafted genuine leather with adjustable strap.",
        inStock: true,
    },
    {
        id: 4,
        name: "Smartwatch Pro",
        category: "Electronics",
        price: 129.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
        description: "Track fitness, receive notifications, and more.",
        inStock: false,
    },
    {
        id: 5,
        name: "Classic Denim Jacket",
        category: "Clothing",
        price: 49.99,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=300&h=300&fit=crop",
        description: "Timeless style for every wardrobe.",
        inStock: true,
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 34.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
        description: "360° sound with waterproof build. Perfect outdoors.",
        inStock: true,
    },
    {
        id: 7,
        name: "Yoga Mat Premium",
        category: "Sports",
        price: 24.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=300&h=300&fit=crop",
        description: "Non-slip surface, eco-friendly materials.",
        inStock: true,
    },
    {
        id: 8,
        name: "Canvas Backpack",
        category: "Bags",
        price: 29.99,
        rating: 3.9,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
        description: "Durable canvas, fits 15-inch laptop.",
        inStock: true,
    },
    {
        id: 9,
        name: "Casual Linen Shirt",
        category: "Clothing",
        price: 22.99,
        rating: 4.0,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop",
        description: "Breathable and perfect for warm weather.",
        inStock: true,
    },
    {
        id: 10,
        name: "Resistance Band Set",
        category: "Sports",
        price: 14.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=300&h=300&fit=crop",
        description: "5 resistance levels for full-body workouts.",
        inStock: true,
    },
    {
        id: 11,
        name: "High-Top Sneakers",
        category: "Footwear",
        price: 64.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=300&h=300&fit=crop",
        description: "Street style with ankle support.",
        inStock: true,
    },
    {
        id: 12,
        name: "Mechanical Keyboard",
        category: "Electronics",
        price: 89.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop",
        description: "Tactile feedback, RGB backlit keys.",
        inStock: true,
    },
];



export function getCategories() {
    const allCategories = products.map((p) => p.category);       // grab every category

    const unique = [...new Set(allCategories)];  // remove duplicates 

    return ["All", ...unique];                          // prepend "All" as default option
}

export function getPrice() {
    const allPrice = products.map((p) => p.price)

    const price = [... new Set(allPrice)]
    return ['AllPrices', ...price]
}

console.log(getCategories());
