import Layout from "@/components/admin/layout/Layout";
import db from "../../../utils/db";
import { useState } from "react";
import CreateCategory from "@/components/admin/categories/CreateCategory";

type Category = {
    id: string;
    name: string;
    slug: string;
};

const Categories = ({ categories }: any) => {
    const [data, setData] = useState<Category[]>(categories ?? []);

    return (
        <Layout>
            <CreateCategory setCategories={setData} />
            <div className="mt-4">
                {data.map((cat) => (
                    <div key={cat.id}>{cat.name}</div>
                ))}
            </div>
        </Layout>
    );
};

export default Categories;


export async function getServerSideProps(context: any) {
    let categories: Category[] = [];
    if (db.prisma) {
        categories = await db.prisma.category.findMany({
            orderBy: { updatedAt: "desc" },
        });
    }
    return {
        props: {
            categories: JSON.parse(JSON.stringify(categories)),
        },
    };
}
