import { Rating } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
    HeartIcon,
    MinusIcon,
    PlusIcon,
    ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import AccoridanProduct from "./AccoridanProduct";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addToCart, updateCart } from "../../redux/slices/CartSlice";
import { useSession, signIn } from "next-auth/react";
import { showDialog } from "@/redux/slices/DialogSlice";
import { ArrowPathIcon } from "@heroicons/react/24/solid";

const Infos = ({ product, setActiveImg }: any) => {
    const { data: session } = useSession();
    const dispatch = useAppDispatch();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [size, setSize] = useState(router.query.size);
    const [qty, setQty] = useState(1);
    const [error, setError] = useState("");
    const { cartItems: cart } = useAppSelector((state: any) => state.cart);
    // console.log("cart: ", cart);
    useEffect(() => {
        setSize("");
        setQty(1);
    }, [router.query.style]);

    useEffect(() => {
        if (qty > product.quantity) {
            setQty(product.quantity);
        }
    }, [router.query.size]);

    const addToCartHandler = async (buyNow = false) => {
        setLoading(true);
        if (!router.query.size) {
            setError("Please Select a size");
            setLoading(false);
            return;
        }
        
        const sizeIndex = Number(router.query.size);
        const selectedSize = product.sizes[sizeIndex];
        const selectedSubProduct = product.subProducts[product.style || 0];
        const productId = product?._id ?? product?.id;

        if (!selectedSize || !selectedSubProduct || !productId) {
            setError("This product variant is unavailable right now.");
            setLoading(false);
            return;
        }

        const cartProduct: any = {
            _id: productId,
            name: product.name,
            slug: product.slug,
            brand: product.brand,
            style: product.style || 0,
            size: selectedSize.size,
            sizeIndex: sizeIndex,
            price: selectedSize.price,
            priceBefore: selectedSize.price * (1 + (selectedSubProduct.discount || 0) / 100),
            quantity: selectedSize.qty,
            qty: qty,
            images: selectedSubProduct.images,
            color: { color: selectedSubProduct.color.color, image: selectedSubProduct.color.image || "" },
            discount: selectedSubProduct.discount,
            shipping: product.shipping || 0,
            _uid: `${productId}_${product.style || 0}_${sizeIndex}`
        };

        let exist = cart.find((p: any) => p._uid === cartProduct._uid);
        if (exist) {
            let newCart = cart.map((p: any) => {
                if (p._uid == exist._uid) {
                    return { ...p, qty: qty };
                }
                return p;
            });
            dispatch(updateCart(newCart));
            setError("");
            setLoading(false);
        } else {
            dispatch(addToCart(cartProduct));
            setError("");
            setLoading(false);
        }
        
        if (!buyNow) {
            dispatch(showDialog({
                header: "Added to Cart!",
                msgs: [
                    {
                        msg: `${product.name} has been added to your cart.`,
                        type: "success"
                    }
                ]
            }));
        }
        
        if (buyNow) {
            setTimeout(() => {
                router.push("/checkout");
            }, 300);
        }
    };

    const handleWishlist = async () => {
        try {
            if (!session) {
                return signIn();
            }
            dispatch(
                showDialog({
                    header: "Product added to wishlist successfully.",
                    msgs: [
                        {
                            msg: "Product added to wishlist (Demo mode)",
                            type: "success",
                        },
                    ],
                })
            );
        } catch (error: any) {
            dispatch(
                showDialog({
                    header: "Wishlist Error",
                    msgs: [
                        {
                            msg: "Wishlist is disabled in demo mode",
                            type: "error",
                        },
                    ],
                })
            );
        }
    };

    return (
        <div className="flex flex-col row-span-3 md:col-span-3 max-md:px-2 mb-4">
            <h1 className="text-2xl font-bold ">{product.name}</h1>
            <div className="flex items-center ">
                <span className="cursor-pointer uppercase hover:underline text-sm mr-3 text-slate-600">
                    {product.brand}
                </span>
                <Rating
                    name="half-rating-read"
                    defaultValue={product.rating}
                    precision={0.5}
                    readOnly
                    style={{ color: "#FACF19" }}
                />
                <span className="text-slate-500">
                    ({product.numberReviews}{" "}
                    {product.numberReviews >= 1 ? "reviews" : "review"})
                </span>
            </div>
            <div className="flex w-full bg-slate-200 h-[1px]" />

            <div className="mt-2 flex items-center">
                <div className="text-4xl font-semibold text-red-500">
                    {!size ? `${product.priceRange}` : `${product.price}$`}
                </div>

                {product.discount > 0 ? (
                    <div className="ml-2  text-slate-400">
                        {size && (
                            <span className=" text-xl line-through">
                                {product.priceBefore}
                            </span>
                        )}
                        <span className="ml-1 text-blue-500">
                            (-{product.discount}%)
                        </span>
                    </div>
                ) : (
                    ""
                )}
            </div>

            <div className="mt-1  text-sm text-slate-500">
                {size
                    ? product.quantity || 0
                    : (product.sizes || []).reduce(
                          (start: any, next: any) => start + (next.qty || 0),
                          0
                      )}{" "}
                pieces Available
            </div>

            <p className=" mt-3  text-sm">{product.description}</p>

            <div className="mt-3 ">
                <h4 className="font-semibold text-slate-700">Select a Size:</h4>
                <div className="mt-2 flex gap-3 ">
                    {(product.sizes || []).map((size: any, i: any) => (
                        <Link
                            key={i}
                            href={`/product/${product.slug}?style=${router.query.style}&size=${i}`}
                        >
                            <div
                                onClick={() => setSize(size.size)}
                                className={`flex items-center justify-center w-11 h-11 rounded-full bg-slate-200 text-slate-700 hover:outline hover:outline-1 hover:outline-slate-400 hover:outline-offset-[3px] transition-all transition  ${
                                    i == router.query.size &&
                                    "font-semibold outline outline-1 outline-slate-400 outline-offset-[3px] bg-gradient-to-r from-amazon-orange to-slate-100"
                                }`}
                            >
                                {size.size}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="mt-2 ">
                <h4 className="font-semibold text-slate-700">
                    Select a Color:
                </h4>
                <div className="mt-2 flex gap-3">
                    {(product.subProducts || []).map((sub: any, i: any) => (
                            <span
                                key={i}
                                className={`rounded-full w-11 h-11 hover:outline outline-1 hover:outline-offset-[3px] hover:outline-slate-400  transition-all transition ${
                                    i == router.query.style
                                        ? "outline outline-1 outline-offset-[3px] outline-slate-400"
                                        : ""
                                }`}
                                onMouseOver={() =>
                                    setActiveImg(
                                        product.subProducts?.[i]?.images?.[0]?.url || ""
                                    )
                                }
                                onMouseLeave={() => setActiveImg("")}
                            >
                                <Link
                                    href={`/product/${product.slug}/?style=${i}`}
                                >
                                    <img
                                        className="rounded-full object-cover h-11"
                                        width={44}
                                        height={44}
                                        src={
                                            sub?.color?.image ||
                                            "https://picsum.photos/44/44?random=99"
                                        }
                                        alt={sub?.color?.color || "color"}
                                    />
                                </Link>
                            </span>
                        ))}
                </div>
            </div>

            <div className="mt-6  flex items-center space-x-2">
                <button
                    className="bg-slate-200 p-1.5 rounded-full hover:bg-slate-300"
                    onClick={() => qty > 1 && setQty((prev) => prev - 1)}
                >
                    <MinusIcon className="w-4 h-4  text-slate-800" />
                </button>
                <span className="text-m text-slate-900">{qty}</span>
                <button
                    className="bg-slate-200 p-1.5 rounded-full hover:bg-slate-300"
                    onClick={() =>
                        qty < product.quantity && setQty((prev) => prev + 1)
                    }
                >
                    <PlusIcon className="w-4 h-4  text-slate-900" />
                </button>
            </div>

            <div className="mt-2 flex flex-col md:flex-row md:space-x-3">
                <button
                    className={`flex flex-grow items-center justify-center bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark  p-2 rounded-full space-x-2 hover:text-slate-100 hover:from-amazon-blue_light hover:to-slate-500 hover:shadow-md transition duration-300 ${
                        product.quantity < 1 ? "cursor-not-allowed" : ""
                    }`}
                    disabled={product.quantity < 1}
                    onClick={() => addToCartHandler()}
                >
                    {loading ? (
                        <>
                            <ArrowPathIcon className="w-8 h-8" />
                            <span className="font-semibold text-xl">
                                Loading...
                            </span>
                        </>
                    ) : (
                        <>
                            <ShoppingBagIcon className="w-8 h-8" />
                            <span className="font-semibold text-xl">
                                ADD TO CART
                            </span>
                        </>
                    )}
                </button>

                <button
                    className={`flex flex-grow items-center justify-center bg-gradient-to-r from-amazon-blue_light to-amazon-blue_dark text-white p-2 rounded-full space-x-2 hover:opacity-90 hover:shadow-md transition duration-300 max-md:mt-3 ${
                        product.quantity < 1 ? "cursor-not-allowed" : ""
                    }`}
                    disabled={product.quantity < 1}
                    onClick={() => addToCartHandler(true)}
                >
                    {loading ? (
                        <>
                            <ArrowPathIcon className="w-8 h-8" />
                            <span className="font-semibold text-xl">
                                Loading...
                            </span>
                        </>
                    ) : (
                        <>
                            <ShoppingBagIcon className="w-8 h-8" />
                            <span className="font-semibold text-xl">
                                BUY NOW
                            </span>
                        </>
                    )}
                </button>

                <button
                    onClick={() => handleWishlist()}
                    className="flex items-center bg-slate-200 text-amazon-blue_light p-2 rounded space-x-2 hover:bg-amazon-blue_light hover:text-slate-100 transition duration-500 ease-in-out max-md:mt-3"
                >
                    <HeartIcon className="w-8 h-8" />
                    <span>WishList</span>
                </button>
            </div>
            <div className="m-2">
                {error && (
                    <span className="mt-2 text-red-500 font-semibold">
                        {error}
                    </span>
                )}
            </div>

            <div className="mt-4">
                <AccoridanProduct
                    details={product.details}
                    questions={product.questions}
                />
            </div>
        </div>
    );
};

export default Infos;
