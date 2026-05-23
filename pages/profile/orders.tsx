import Layout from "@/components/profile/layout/Layout";
import Link from "next/link";
import { CheckBadgeIcon, EyeIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";
import { useAppSelector } from "@/redux/hooks";
import { selectOrders } from "@/redux/slices/OrderSlice";

const Orders = () => {
    const { data: session } = useSession();
    const orders = useAppSelector(selectOrders);

    useEffect(() => {
        if (!session) {
            signIn();
        }
    }, [session]);

    const getImageSrc = (value: any) => {
        if (!value) return "https://via.placeholder.com/150";
        if (typeof value === "string") return value;
        if (typeof value === "object") {
            if (typeof value.url === "string") return value.url;
            if (typeof value.secure_url === "string") return value.secure_url;
            if (typeof value.src === "string") return value.src;
        }
        return "https://via.placeholder.com/150";
    };

    const mockUser = {
        _id: "1",
        name: session?.user?.name || "Demo User",
        email: session?.user?.email || "demo@example.com"
    };

    return (
        <>
            <Layout user={mockUser} tab={0} title={`${mockUser.name}'s Orders`}>
                <div className="text-center">
                    <h2 className="text-2xl sm:text-4xl font-bold mb-6">My Orders</h2>
                    
                    {orders.length === 0 ? (
                        <div className="py-10">
                            <p className="text-xl text-gray-600">You have no orders yet.</p>
                            <Link href="/" className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark font-semibold rounded-full hover:scale-95 transition">
                                Shop Now
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-4 sm:hidden">
                                {orders.map((order: any, i: any) => (
                                    <div
                                        key={order._id || i}
                                        className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <div className="text-xs text-slate-500">Order ID</div>
                                                <div className="font-mono text-sm break-all">{order._id}</div>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    alert(
                                                        `Order details for ${order._id}\n\nThis is a demo, order details are not available.`
                                                    )
                                                }
                                                className="flex-shrink-0 hover:opacity-80"
                                                aria-label="View Order"
                                            >
                                                <EyeIcon className="h-7 w-7 fill-slate-500 hover:fill-slate-800" />
                                            </button>
                                        </div>

                                        <div className="mt-3 flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                                                {order.paymentMethod}
                                            </span>
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    order.status === "Delivered"
                                                        ? "bg-green-100 text-green-800"
                                                        : order.status === "Shipped"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-yellow-100 text-yellow-800"
                                                }`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>

                                        <div className="mt-3 flex items-center justify-between">
                                            <div className="text-sm">
                                                Total:{" "}
                                                <span className="font-bold">{order.total}$</span>
                                            </div>
                                            <div>
                                                {order.isPaid == true ? (
                                                    <CheckBadgeIcon className="h-7 w-7 fill-green-500" />
                                                ) : (
                                                    <XCircleIcon className="h-7 w-7 fill-red-500" />
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {(order.products || []).slice(0, 6).map((p: any) => (
                                                <img
                                                    key={p._id || p.name}
                                                    src={getImageSrc(p.image)}
                                                    alt={p.name}
                                                    width={44}
                                                    height={44}
                                                    className="h-11 w-11 rounded-full object-cover"
                                                />
                                            ))}
                                            {(order.products || []).length > 6 && (
                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                                                    +{order.products.length - 6}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="hidden sm:block overflow-x-auto">
                                <table className="min-w-[900px] w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="px-4 py-3 text-left border-b">Order ID</th>
                                            <th className="px-4 py-3 text-left border-b">Products</th>
                                            <th className="px-4 py-3 text-left border-b">Payment Method</th>
                                            <th className="px-4 py-3 text-left border-b">Total</th>
                                            <th className="px-4 py-3 text-left border-b">Paid</th>
                                            <th className="px-4 py-3 text-left border-b">Status</th>
                                            <th className="px-4 py-3 text-left border-b">View</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map((order: any, i: any) => (
                                            <tr key={order._id || i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 border-b font-mono text-sm">{order._id}</td>
                                                <td className="px-4 py-3 border-b">
                                                    <div className="flex gap-2">
                                                        {(order.products || []).slice(0, 8).map((p: any) => (
                                                            <img
                                                                key={p._id || p.name}
                                                                src={getImageSrc(p.image)}
                                                                alt={p.name}
                                                                width={50}
                                                                height={50}
                                                                className="h-12 w-12 rounded-full object-cover"
                                                            />
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 border-b">{order.paymentMethod}</td>
                                                <td className="px-4 py-3 border-b font-semibold">{order.total}$</td>
                                                <td className="px-4 py-3 border-b">
                                                    {order.isPaid == true ? (
                                                        <CheckBadgeIcon className="w-8 h-8 fill-green-500" />
                                                    ) : (
                                                        <XCircleIcon className="w-8 h-8 fill-red-500" />
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 border-b">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                                        'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 border-b">
                                                    <button
                                                        onClick={() => alert(`Order details for ${order._id}\n\nThis is a demo, order details are not available.`)}
                                                        className="hover:opacity-80"
                                                    >
                                                        <EyeIcon className="w-8 h-8 fill-slate-500 cursor-pointer hover:fill-slate-800" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </Layout>
        </>
    );
};

export default Orders;
