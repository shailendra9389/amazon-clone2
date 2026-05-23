import Header from "@/components/Header/Header";
import ProductCard from "@/components/Home/productCard/ProductCard";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";

const mockCategories = [
    { _id: "1", name: "shoes", slug: "shoes" },
    { _id: "2", name: "women clothing", slug: "women-clothing" },
    { _id: "3", name: "Beauty", slug: "beauty" },
    { _id: "4", name: "Kids", slug: "kids" }
];

const mockProducts = [
    {
        _id: "1",
        name: "Premium Running Shoes",
        description: "High-quality running shoes for athletes with excellent cushioning and support.",
        brand: "Nike",
        slug: "premium-running-shoes",
        category: { _id: "1", name: "shoes", slug: "shoes" },
        subCategories: [],
        details: [
            { name: "Material", value: "Synthetic Leather" },
            { name: "Closure", value: "Lace-Up" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.5,
        numberReviews: 120,
        shipping: 0,
        subProducts: [
            {
                sku: "shoe-001",
                images: [{ url: "https://cdn.pixabay.com/photo/2014/06/18/18/42/running-shoe-371625_1280.jpg" }],
                description_images: [],
                color: { color: "Black", image: "https://cdn.pixabay.com/photo/2014/06/18/18/42/running-shoe-371625_1280.jpg" },
                sizes: [
                    { size: "US 8", qty: 50, price: 129.99 },
                    { size: "US 9", qty: 45, price: 129.99 },
                    { size: "US 10", qty: 30, price: 129.99 },
                    { size: "US 11", qty: 20, price: 129.99 }
                ],
                discount: 10,
                sold: 45
            }
        ],
        sizes: [
            { size: "US 8", qty: 50, price: 129.99 },
            { size: "US 9", qty: 45, price: 129.99 },
            { size: "US 10", qty: 30, price: 129.99 },
            { size: "US 11", qty: 20, price: 129.99 }
        ],
        colors: [
            { color: "Black", image: "https://cdn.pixabay.com/photo/2014/06/18/18/42/running-shoe-371625_1280.jpg" }
        ],
        allSizes: [
            { size: "US 8" },
            { size: "US 9" },
            { size: "US 10" },
            { size: "US 11" }
        ],
        quantity: 145,
        price: 129.99,
        priceBefore: 144.99,
        discount: 10,
        priceRange: "$129.99",
        style: 0
    },
    {
        _id: "2",
        name: "Women's Cotton T-Shirt",
        description: "Comfortable 100% cotton t-shirt perfect for casual wear.",
        brand: "Zara",
        slug: "womens-cotton-tshirt",
        category: { _id: "2", name: "women clothing", slug: "women-clothing" },
        subCategories: [],
        details: [
            { name: "Material", value: "100% Cotton" },
            { name: "Fit", value: "Regular" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.8,
        numberReviews: 85,
        shipping: 5.99,
        subProducts: [
            {
                sku: "shirt-001",
                images: [{ url: "https://tse1.mm.bing.net/th/id/OIP._QNccM4Z4LcyheQzDrRXzAHaHa?pid=Api&P=0&h=180" }],
                description_images: [],
                color: { color: "White", image: "https://tse1.mm.bing.net/th/id/OIP._QNccM4Z4LcyheQzDrRXzAHaHa?pid=Api&P=0&h=180" },
                sizes: [
                    { size: "XS", qty: 100, price: 29.99 },
                    { size: "S", qty: 80, price: 29.99 },
                    { size: "M", qty: 60, price: 29.99 },
                    { size: "L", qty: 40, price: 29.99 }
                ],
                discount: 0,
                sold: 120
            }
        ],
        sizes: [
            { size: "XS", qty: 100, price: 29.99 },
            { size: "S", qty: 80, price: 29.99 },
            { size: "M", qty: 60, price: 29.99 },
            { size: "L", qty: 40, price: 29.99 }
        ],
        colors: [
            { color: "White", image: "https://tse1.mm.bing.net/th/id/OIP._QNccM4Z4LcyheQzDrRXzAHaHa?pid=Api&P=0&h=180" }
        ],
        allSizes: [
            { size: "XS" },
            { size: "S" },
            { size: "M" },
            { size: "L" }
        ],
        quantity: 280,
        price: 29.99,
        priceBefore: 29.99,
        discount: 0,
        priceRange: "$29.99",
        style: 0
    },
    {
        _id: "3",
        name: "Kids Sneakers",
        description: "Comfortable sneakers for kids with excellent cushioning.",
        brand: "Adidas",
        slug: "kids-sneakers",
        category: { _id: "4", name: "Kids", slug: "kids" },
        subCategories: [],
        details: [
            { name: "Material", value: "Synthetic" },
            { name: "Closure", value: "Lace-Up" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.7,
        numberReviews: 65,
        shipping: 0,
        subProducts: [
            {
                sku: "kid-001",
                images: [{ url: "https://tse2.mm.bing.net/th/id/OIP.xAHbwtWvGzeKfaSjFxKDrQHaFj?pid=Api&P=0&h=180" }],
                description_images: [],
                color: { color: "Blue", image: "https://tse2.mm.bing.net/th/id/OIP.xAHbwtWvGzeKfaSjFxKDrQHaFj?pid=Api&P=0&h=180" },
                sizes: [
                    { size: "US 2", qty: 30, price: 49.99 },
                    { size: "US 3", qty: 25, price: 49.99 }
                ],
                discount: 15,
                sold: 78
            }
        ],
        sizes: [
            { size: "US 2", qty: 30, price: 49.99 },
            { size: "US 3", qty: 25, price: 49.99 }
        ],
        colors: [
            { color: "Blue", image: "https://tse2.mm.bing.net/th/id/OIP.xAHbwtWvGzeKfaSjFxKDrQHaFj?pid=Api&P=0&h=180" }
        ],
        allSizes: [
            { size: "US 2" },
            { size: "US 3" }
        ],
        quantity: 55,
        price: 49.99,
        priceBefore: 58.81,
        discount: 15,
        priceRange: "$49.99",
        style: 0
    },
    {
        _id: "4",
        name: "Luxury Lipstick Set",
        description: "Premium lipstick collection with 12 beautiful shades.",
        brand: "MAC",
        slug: "luxury-lipstick-set",
        category: { _id: "3", name: "Beauty", slug: "beauty" },
        subCategories: [],
        details: [
            { name: "Shades", value: "12 Colors" },
            { name: "Finish", value: "Matte & Satin" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.9,
        numberReviews: 210,
        shipping: 3.99,
        subProducts: [
            {
                sku: "beauty-001",
                images: [{ url: "https://i.pinimg.com/736x/b2/fb/74/b2fb74d9c9a74155aa33d273562f221c.jpg" }],
                description_images: [],
                color: { color: "Red", image: "https://i.pinimg.com/736x/b2/fb/74/b2fb74d9c9a74155aa33d273562f221c.jpg" },
                sizes: [{ size: "One Size", qty: 200, price: 39.99 }],
                discount: 20,
                sold: 340
            }
        ],
        sizes: [
            { size: "One Size", qty: 200, price: 39.99 }
        ],
        colors: [
            { color: "Red", image: "https://i.pinimg.com/736x/b2/fb/74/b2fb74d9c9a74155aa33d273562f221c.jpg" }
        ],
        allSizes: [
            { size: "One Size" }
        ],
        quantity: 200,
        price: 39.99,
        priceBefore: 49.99,
        discount: 20,
        priceRange: "$39.99",
        style: 0
    },
    {
        _id: "5",
        name: "Basketball Shoes",
        description: "Professional basketball shoes with excellent grip and support.",
        brand: "Nike",
        slug: "basketball-shoes",
        category: { _id: "1", name: "shoes", slug: "shoes" },
        subCategories: [],
        details: [
            { name: "Material", value: "Leather" },
            { name: "Sole", value: "Rubber" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.6,
        numberReviews: 180,
        shipping: 0,
        subProducts: [
            {
                sku: "shoe-002",
                images: [{ url: "https://tse2.mm.bing.net/th/id/OIP.otq-Wrjjhmmx_JqyCpCP-AHaHa?pid=Api&P=0&h=180" }],
                description_images: [],
                color: { color: "Red", image: "https://tse2.mm.bing.net/th/id/OIP.otq-Wrjjhmmx_JqyCpCP-AHaHa?pid=Api&P=0&h=180" },
                sizes: [
                    { size: "US 10", qty: 40, price: 159.99 },
                    { size: "US 11", qty: 35, price: 159.99 },
                    { size: "US 12", qty: 20, price: 159.99 }
                ],
                discount: 5,
                sold: 89
            }
        ],
        sizes: [
            { size: "US 10", qty: 40, price: 159.99 },
            { size: "US 11", qty: 35, price: 159.99 },
            { size: "US 12", qty: 20, price: 159.99 }
        ],
        colors: [
            { color: "Red", image: "https://tse2.mm.bing.net/th/id/OIP.otq-Wrjjhmmx_JqyCpCP-AHaHa?pid=Api&P=0&h=180" }
        ],
        allSizes: [
            { size: "US 10" },
            { size: "US 11" },
            { size: "US 12" }
        ],
        quantity: 95,
        price: 159.99,
        priceBefore: 168.41,
        discount: 5,
        priceRange: "$159.99",
        style: 0
    },
    {
        _id: "6",
        name: "Summer Dress",
        description: "Light summer dress for women with beautiful floral print.",
        brand: "H&M",
        slug: "summer-dress",
        category: { _id: "2", name: "women clothing", slug: "women-clothing" },
        subCategories: [],
        details: [
            { name: "Material", value: "Cotton Blend" },
            { name: "Fit", value: "Regular" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.4,
        numberReviews: 95,
        shipping: 4.99,
        subProducts: [
            {
                sku: "dress-001",
                images: [{ url: "https://www.graceandlace.com/cdn/shop/files/FloralSummerMaxiDress-1.jpg?v=1715707860" }],
                description_images: [],
                color: { color: "Blue", image: "https://www.graceandlace.com/cdn/shop/files/FloralSummerMaxiDress-1.jpg?v=1715707860" },
                sizes: [
                    { size: "XS", qty: 60, price: 49.99 },
                    { size: "S", qty: 50, price: 49.99 },
                    { size: "M", qty: 40, price: 49.99 },
                    { size: "L", qty: 30, price: 49.99 }
                ],
                discount: 25,
                sold: 156
            }
        ],
        sizes: [
            { size: "XS", qty: 60, price: 49.99 },
            { size: "S", qty: 50, price: 49.99 },
            { size: "M", qty: 40, price: 49.99 },
            { size: "L", qty: 30, price: 49.99 }
        ],
        colors: [
            { color: "Blue", image: "https://www.graceandlace.com/cdn/shop/files/FloralSummerMaxiDress-1.jpg?v=1715707860" }
        ],
        allSizes: [
            { size: "XS" },
            { size: "S" },
            { size: "M" },
            { size: "L" }
        ],
        quantity: 180,
        price: 49.99,
        priceBefore: 66.65,
        discount: 25,
        priceRange: "$49.99",
        style: 0
    },
    {
        _id: "7",
        name: "Kids T-Shirt Pack",
        description: "3-pack cotton t-shirts for kids in vibrant colors.",
        brand: "Gap",
        slug: "kids-tshirt-pack",
        category: { _id: "4", name: "Kids", slug: "kids" },
        subCategories: [],
        details: [
            { name: "Quantity", value: "3-Pack" },
            { name: "Material", value: "100% Cotton" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.8,
        numberReviews: 140,
        shipping: 0,
        subProducts: [
            {
                sku: "kid-002",
                images: [{ url: "https://tse2.mm.bing.net/th/id/OIP.SptAxVL-tbCDPLVj-iN9sgHaGd?pid=Api&P=0&h=180" }],
                description_images: [],
                color: { color: "Multicolor", image: "https://tse2.mm.bing.net/th/id/OIP.SptAxVL-tbCDPLVj-iN9sgHaGd?pid=Api&P=0&h=180" },
                sizes: [
                    { size: "XS", qty: 80, price: 24.99 },
                    { size: "S", qty: 70, price: 24.99 }
                ],
                discount: 10,
                sold: 203
            }
        ],
        sizes: [
            { size: "XS", qty: 80, price: 24.99 },
            { size: "S", qty: 70, price: 24.99 }
        ],
        colors: [
            { color: "Multicolor", image: "https://tse2.mm.bing.net/th/id/OIP.SptAxVL-tbCDPLVj-iN9sgHaGd?pid=Api&P=0&h=180" }
        ],
        allSizes: [
            { size: "XS" },
            { size: "S" }
        ],
        quantity: 150,
        price: 24.99,
        priceBefore: 27.77,
        discount: 10,
        priceRange: "$24.99",
        style: 0
    },
    {
        _id: "8",
        name: "Skincare Essentials",
        description: "Complete skincare routine set for healthy, glowing skin.",
        brand: "The Ordinary",
        slug: "skincare-essentials",
        category: { _id: "3", name: "Beauty", slug: "beauty" },
        subCategories: [],
        details: [
            { name: "Products", value: "5-Piece Set" },
            { name: "Skin Type", value: "All Skin Types" }
        ],
        questions: [],
        reviews: [],
        refundPolicy: "30 days",
        rating: 4.7,
        numberReviews: 320,
        shipping: 2.99,
        subProducts: [
            {
                sku: "beauty-002",
                images: [{ url: "https://i.pinimg.com/originals/32/6e/75/326e757cad51be365e46f941b56a6f82.jpg" }],
                description_images: [],
                color: { color: "White", image: "https://i.pinimg.com/originals/32/6e/75/326e757cad51be365e46f941b56a6f82.jpg" },
                sizes: [{ size: "One Size", qty: 150, price: 59.99 }],
                discount: 15,
                sold: 450
            }
        ],
        sizes: [
            { size: "One Size", qty: 150, price: 59.99 }
        ],
        colors: [
            { color: "White", image: "https://i.pinimg.com/originals/32/6e/75/326e757cad51be365e46f941b56a6f82.jpg" }
        ],
        allSizes: [
            { size: "One Size" }
        ],
        quantity: 150,
        price: 59.99,
        priceBefore: 70.58,
        discount: 15,
        priceRange: "$59.99",
        style: 0
    }
];

const Browse = () => {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState<string>(
        typeof router.query?.search === "string" ? router.query.search : ""
    );
    const [category, setCategory] = useState<string>(
        typeof router.query?.category === "string" ? router.query.category : ""
    );

    const searchHandler = (query: string) => {
        setSearchQuery(query);
        const nextQuery: any = {};
        if (query) nextQuery.search = query;
        if (category) nextQuery.category = category;
        router.push({ pathname: "/browse", query: nextQuery }, undefined, { shallow: true });
    };

    const categoryHandler = (slug: string) => {
        const nextCategory = slug === category ? "" : slug;
        setCategory(nextCategory);
        const nextQuery: any = {};
        if (searchQuery) nextQuery.search = searchQuery;
        if (nextCategory) nextQuery.category = nextCategory;
        router.push({ pathname: "/browse", query: nextQuery }, undefined, { shallow: true });
    };

    const filteredProducts = mockProducts.filter((product: any) => {
        if (category && product.category?.slug !== category) return false;
        if (!searchQuery) return true;
        
        const query = searchQuery.toLowerCase();
        return (
            product.name.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.name.toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        if (router.query.search) {
            setSearchQuery(router.query.search as string);
        }
    }, [router.query.search]);

    useEffect(() => {
        if (router.query.category) {
            setCategory(router.query.category as string);
        } else {
            setCategory("");
        }
    }, [router.query.category]);

    return (
        <>
            <Header title={"Browse Products"} searchHandler={searchHandler} />
            <div className="max-w-screen-2xl mx-auto bg-slate-100 p-1 md:p-6 gap-2">
                <div>
                    <div className="flex items-center text-sm">
                        <span className="text-slate-700">Home</span>
                        <ChevronRightIcon className="w-4 h-4 mx-1 fill-slate-600 " />
                        <span className="text-slate-700">Browse</span>
                        {searchQuery && (
                            <>
                                <ChevronRightIcon className="w-4 h-4 mx-1 fill-slate-600 " />
                                <span className="text-slate-700 font-semibold">Search: {searchQuery}</span>
                            </>
                        )}
                        {category && (
                            <>
                                <ChevronRightIcon className="w-4 h-4 mx-1 fill-slate-600 " />
                                <span className="text-slate-700 font-semibold">Category: {category}</span>
                            </>
                        )}
                    </div>

                    <div
                        className="mt-2 flex flex-wrap gap-3 flex-wrap"
                    >
                        <button
                            className={`flex items-center justify-center w-40 md:w-56 h-10 border bg-white rounded ${
                                !category ? "border-amazon-blue_light" : ""
                            }`}
                            onClick={() => categoryHandler("")}
                        >
                            All
                        </button>
                        {mockCategories.map((c: any) => (
                            <button
                                type="button"
                                className={`flex items-center justify-center w-40 md:w-56 h-10 border bg-white rounded ${
                                    category === c.slug ? "border-amazon-blue_light" : ""
                                }`}
                                key={c._id}
                                onClick={() => categoryHandler(c.slug)}
                            >
                                {c.name}
                            </button>
                        ))}
                    </div>
                </div>
                {filteredProducts.length > 0 ? (
                    <div
                        className="mt-2 grid grid-cols-2 gap-3 bg-slate-100 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                    >
                        {filteredProducts.map((p: any) => (
                            <ProductCard product={p} key={p._id} />
                        ))}
                    </div>
                ) : (
                    <div 
                        className="mt-8 flex items-center justify-center w-full"
                    >
                        <div className="bg-white p-8 rounded-lg shadow-md text-center">
                            <h2 className="text-xl font-bold text-slate-700 mb-2">No products found</h2>
                            <p className="text-slate-500">Try searching for something else</p>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Browse;
