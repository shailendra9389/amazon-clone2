import Payment from "@/components/order/Payment";
import Header from "@/components/Header/Header";
import OrderInfo from "@/components/order/OrderInfo";
import Product from "@/components/order/Product";
import Total from "@/components/order/Total";
import UserInfo from "@/components/order/UserInfo";
import { useEffect, useState } from "react";
import DotLoaderSpinner from "@/components/loaders/dotLoader/DotLoaderSpinner";
import db from "@/utils/db";

const OrderPage = ({ order: orderData }: any) => {
    const [order ,setOrder] = useState(orderData);
    const [loading, setLoading] = useState(false);
    console.log
    return (
        <>
        {
            loading && (
                <DotLoaderSpinner loading={loading} />
            )
        }
            <Header title="Full Amazon Clone React" />
            <main className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-4 bg-gray-100 px-4 pt-5 pb-8 sm:px-6 lg:grid-cols-3 lg:gap-8 lg:px-10">
                <section className="bg-white p-2 sm:p-4 lg:col-span-2 lg:p-5 rounded-xl border">
                    <OrderInfo order={order} />

                    {order.products.map((product: any,i: any) => (
                        <Product key={i} product={product} />
                    ))}

                    <Total order={order} />
                </section>
                <section className="h-fit bg-white p-2 sm:p-4 lg:col-span-1 lg:p-5 rounded-xl border">
                    <UserInfo order={orderData} />
                    {order.isPaid == false && (<Payment order={order} setOrder={setOrder} setLoading={setLoading} profile={false} />)}
                </section>
            </main>
        </>
    );
};

export default OrderPage;

export async function getServerSideProps(context: any) {
    const { query } = context;
    const id = query.id;
    let order = null;
    if (db.prisma) {
        order = await db.prisma.order.findUnique({
            where: { id },
            include: { user: true },
        });
    }

    if (!order) {
        return {
            notFound: true,
        };
    }

    const normalizedOrder: any = {
        ...order,
        _id: order.id,
    };

    return {
        props: {
            order: JSON.parse(JSON.stringify(normalizedOrder)),
        },
    };
}
