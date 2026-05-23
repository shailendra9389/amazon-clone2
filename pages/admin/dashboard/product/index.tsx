import Layout from "@/components/admin/layout/Layout";
import db from "@/utils/db";
import AllProduct from "@/components/admin/product/index";

const Products = ({ products }: any) => {
    // console.log('products: ', products)
    return (
        <Layout>
            <AllProduct products={products} />
        </Layout>
    );
};

export default Products;

export const getServerSideProps = async (ctx: any) => {
    let products: any[] = [];
    if (db.prisma) {
        products = await db.prisma.product.findMany({
            include: { category: true },
            orderBy: { updatedAt: "desc" },
        });
    }

    return {
        props: {
            products: JSON.parse(JSON.stringify(products)),
        },
    };
};
