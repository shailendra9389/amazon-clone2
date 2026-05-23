import { useState } from "react";
import Layout from "@/components/admin/layout/Layout";
import CreateSubCategory from "@/components/admin/subcategory/CreateSubCategory";

import db from "../../../utils/db";


const Categories = ({ categories, subCategories }: any) => {
    const [data, setData] = useState(subCategories);

    return (
        <Layout>
            <CreateSubCategory setSubCategories={setData} categories={categories} />
            <div className="mt-4">
                {data?.map((cat: any, i: number) => (
                    <div key={i}>{cat.name}</div>
                ))}
            </div>
        </Layout>
    );
};

export default Categories;


export async function getServerSideProps(context: any) {
    let categories: any[] = [];
    let subCategories: any[] = [];
    if (db.prisma) {
        categories = await db.prisma.category.findMany({
            orderBy: { updatedAt: "desc" },
        });
        subCategories = await db.prisma.subCategory.findMany({
            orderBy: { updatedAt: "desc" },
        });
    }
    
    return {
        props: {
            categories: JSON.parse(JSON.stringify(categories)),
            subCategories: JSON.parse(JSON.stringify(subCategories)),
        }
    }
}
