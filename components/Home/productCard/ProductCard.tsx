import Link from "next/link";
import { useEffect, useState } from "react";
import ProductSwiper from "./ProductSwiper";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { useAppDispatch } from "@/redux/hooks";
import { addToCart } from "@/redux/slices/CartSlice";
import { showDialog } from "@/redux/slices/DialogSlice";

const ProductCard = ({ product }: any) => {
    const dispatch = useAppDispatch();
    const [active, setActive] = useState(0);
    const [images, setImages] = useState<any[]>(
        product?.subProducts?.[active]?.images ?? []
    );
    const [prices, setPrices] = useState<any[]>(
        (product?.subProducts?.[active]?.sizes ?? [])
            .map((s: any) => s.price)
            .sort((a: any, b: any) => a - b)
    );
    const [styles, setStyles] = useState<any[]>(
        (product?.subProducts ?? []).map((p: any) => p.color)
    );
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setImages(product.subProducts[active]?.images);
        setPrices(
            product.subProducts[active]?.sizes
                .map((s: any) => s.price)
                .sort((a: any, b: any) => a - b)
        );
    }, [active]);

    return (
        <div className="flex flex-col relative w-[215px] rounded p-1">
            <Link href={`/product/${product.slug}?style=${active}${`${product.subProducts[active].sizes.length > 1 ? '&size='+ active : ''}`}`}>
                <ProductSwiper images={images} />
            </Link>
            {product.subProducts[active].discount > 0 && (
                <div className=" flex items-center justify-center absolute bg-yellow-400 w-9 h-9 rounded-full top-0 -right-1 text-sm z-50">
                    -{product.subProducts[active].discount}%
                </div>
            )}
            <div className=" mt-2">
                <Link href={`/product/${product.slug}?style=${active}`}>
                    <h3>
                        {product.name.length > 45
                            ? `${product.name.substring(0, 45)}`
                            : product.name}
                    </h3>
                </Link>
                <span className="text-xs text-red-500">
                    {prices.length === 1
                        ? `USD${prices[0]}$`
                        : `USD${prices[0]} - ${prices[prices.length - 1]}$`}
                </span>
                <div className="flex space-x-2 mt-1">
                    {styles &&
                        styles.map((style: any, i: number) =>
                            style.image ? (
                                <img
                                    key={i}
                                    src={style.image}
                                    className={`cursor-pointer h-[25px] object-cover rounded-full hover:outline hover:outline-black active:outline active:outline-black outline-1 outline-offset-2 ${
                                        i === active
                                            ? "outline outline-black"
                                            : ""
                                    }`}
                                    width={25}
                                    height={25}
                                    onMouseOver={() => {
                                        setImages(
                                            product.subProducts[i].images
                                        );
                                        setActive(i);
                                    }}
                                    alt={product.name}
                                />
                            ) : (
                                <span
                                    key={i}
                                    className={`cursor-pointer w-[25px] h-[25px] rounded-full hover:outline hover:outline-black active:outline active:outline-black outline-1 outline-offset-2 ${
                                        i === active
                                            ? "outline outline-black"
                                            : ""
                                    }`}
                                    style={{
                                        backgroundColor: `${style.color}`,
                                    }}
                                    onMouseOver={() => {
                                        setImages(
                                            product.subProducts[i].images
                                        );
                                        setActive(i);
                                    }}
                                ></span>
                            )
                        )}
                </div>
            </div>
            
            <button
                disabled={loading}
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setLoading(true);
                    
                    const selectedSubProduct = product?.subProducts?.[active];
                    const firstSize = selectedSubProduct?.sizes?.[0];
                    const productId = product?._id ?? product?.id;

                    if (!selectedSubProduct || !firstSize || !productId) {
                        dispatch(
                            showDialog({
                                header: "Cannot add to cart",
                                msgs: [
                                    {
                                        msg: "This product variant is unavailable right now.",
                                        type: "error",
                                    },
                                ],
                            })
                        );
                        setLoading(false);
                        return;
                    }
                    
                    const cartProduct: any = {
                        _id: productId,
                        name: product.name,
                        slug: product.slug,
                        brand: product.brand,
                        style: active,
                        size: firstSize.size,
                        sizeIndex: 0,
                        price: firstSize.price,
                        priceBefore: firstSize.price * (1 + (selectedSubProduct.discount || 0) / 100),
                        quantity: firstSize.qty,
                        qty: 1,
                        images: selectedSubProduct.images,
                        color: { color: selectedSubProduct.color.color, image: selectedSubProduct.color.image || "" },
                        discount: selectedSubProduct.discount,
                        shipping: product.shipping || 0,
                        _uid: `${productId}_${active}_0`
                    };
                    
                    dispatch(addToCart(cartProduct));
                    
                    dispatch(showDialog({
                        header: "Added to Cart!",
                        msgs: [
                            {
                                msg: `${product.name} has been added to your cart.`,
                                type: "success"
                            }
                        ]
                    }));
                    
                    setTimeout(() => {
                        setLoading(false);
                    }, 500);
                }}
                className={`mt-3 w-full py-2 px-3 rounded-full font-semibold flex items-center justify-center gap-2 transition ${
                    loading 
                        ? "bg-slate-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark hover:opacity-90"
                }`}
            >
                {loading ? (
                    <span>Adding...</span>
                ) : (
                    <>
                        <ShoppingBagIcon className="w-5 h-5" />
                        <span>Add to Cart</span>
                    </>
                )}
            </button>
        </div>
    );
};

export default ProductCard;
