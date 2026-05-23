import Header from "@/components/Header/Header";
import Sidebar from "../sidebar/Sidebar";

const Layout = ({ user, tab, title, children }: any) => {
    // console.log(session);
    return (
        <>
            <Header title={title} />
            <main className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-4 bg-gray-100 px-4 pt-5 pb-8 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-14">
                <section className="bg-white p-2 sm:p-4 lg:col-span-1 lg:p-5 rounded-xl border">
                    <Sidebar data={{
                        ...user,
                        tab
                    }} />
                </section>
                <section className="bg-white p-2 sm:p-4 lg:col-span-3 lg:p-5 rounded-xl border">
                    {children}
                </section>
            </main>
        </>
    );
};

export default Layout;
