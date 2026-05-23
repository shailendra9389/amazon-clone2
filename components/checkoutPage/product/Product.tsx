import Link from "next/link";

const Product = ({ cart }: any) => {
    const calculateCartTotal = () => {
        return cart.cartItems.reduce(
            (total: number, product: any) => total + (product.price || 0) * product.qty,
            0
        ).toFixed(2);
    };

    return (
        <div>
            <div className="flex items-center justify-between  pb-2 mb-4 border-b border-b-2 ">
                <h3 className="text-xl font-semibold">Cart</h3>
                <span className="text-sm text-slate-600">
                    {cart.cartItems.length == 1
                        ? "1 item"
                        : `${cart.cartItems.length} items`}
                </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cart.cartItems.map((product: any) => {
                    const productImage = product.image || product.images?.[0]?.url || product.subProducts?.[0]?.images?.[0]?.url || "https://picsum.photos/200/200?random=99";
                    return (
                        <div
                            key={product._id || product.slug}
                            className="flex gap-3 rounded-md p-2 outline outline-1 outline-offset-1 outline-slate-300 sm:p-2.5 lg:flex-col lg:gap-0"
                        >
                            <div className="relative h-[120px] w-[120px] flex-shrink-0 sm:h-[140px] sm:w-[140px] lg:h-[220px] lg:w-full">
                                <Link target={"_blank"}
                                    href={`/product/${product.slug || product.name.replaceAll(' ','-')}`}
                                >
                                    <img
                                        src={productImage}
                                        alt={product.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        className="rounded-md cursor-pointer"
                                    />
                                </Link>
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col lg:mt-2">
                                <div className="w-fit text-sm flex items-center space-x-3 pr-5 my-2 bg-slate-100 rounded-full">
                                    {product.style?.image && (
                                        <img
                                            src={product.style.image}
                                            alt={product.name}
                                            width={30}
                                            height={30}
                                            className="rounded-full "
                                        />
                                    )}

                                    <span>{product.size}</span>
                                    <span>
                                        <b className="text-xs mr-1">X</b>
                                        {product.qty}
                                    </span>
                                </div>
                                <div className="mb-1 text-xs font-semibold break-words">
                                    {product.name.length > 18
                                        ? `${product.name.substring(0, 18)}...`
                                        : product.name}
                                </div>
                                <div className="text-sm">
                                    {(product.price * product.qty).toFixed(2)}$
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="my-4 border-t pt-2">
                Subtotal: <span className="font-bold">{calculateCartTotal()}$</span>
            </div>
        </div>
    );
};

export default Product;
