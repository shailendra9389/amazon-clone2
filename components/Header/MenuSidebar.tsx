import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { closeMenu, selectMenu } from "@/redux/slices/MenuSlice";
import { useSession, signIn, signOut } from "next-auth/react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { UserCircleIcon, XMarkIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

const MenuSideBar = () => {
    const dispatch = useAppDispatch();
    const menu = useAppSelector(selectMenu);
    const router = useRouter();
    const { data: session } = useSession();

    const close = () => dispatch(closeMenu());

    const handleSignIn = () => {
        close();
        router.push("/auth/signin");
    };

    const handleSignOut = async () => {
        close();
        try {
            await signOut({ redirect: false });
        } finally {
            router.push("/auth/signin");
        }
    };

    useEffect(() => {
        const handleRouteChangeStart = () => {
            dispatch(closeMenu());
        };

        router.events.on("routeChangeStart", handleRouteChangeStart);
        return () => {
            router.events.off("routeChangeStart", handleRouteChangeStart);
        };
    }, [dispatch, router.events]);

    const categories = [
        { name: "Shoes", slug: "shoes" },
        { name: "Women Clothing", slug: "women-clothing" },
        { name: "Beauty", slug: "beauty" },
        { name: "Kids", slug: "kids" },
    ];

    return (
        <>
            <div
                className={`fixed left-0 top-0 z-[100] h-screen w-72 flex-col bg-white shadow-xl md:w-96 
               ${menu ? "flex" : "hidden"}
            `}
            >
                <div className="relative flex h-full flex-col">
                    <div
                        className="absolute top-3 cursor-pointer -right-12 hover:scale-110 transition"
                        onClick={close}
                    >
                        <XMarkIcon className="h-9 text-white drop-shadow-md" />
                    </div>

                    <div className="flex items-center bg-amazon-blue_light text-white px-8 py-3">
                        <UserCircleIcon className="h-9" />
                        {session ? (
                            <button
                                className="text-left"
                                onClick={() => {
                                    close();
                                    router.push("/profile");
                                }}
                            >
                                <b className="text-xl font-bold ml-3">
                                    Hello, {session.user?.name}
                                </b>
                            </button>
                        ) : (
                            <button
                                className="text-left"
                                onClick={() => {
                                    close();
                                    signIn();
                                }}
                            >
                                <b className="text-xl font-bold ml-3">
                                    Hello, sign in
                                </b>
                            </button>
                        )}
                    </div>

                    <div className="menu-sidebar flex flex-1 flex-col overflow-y-auto py-2 pb-8">
                        <h3>Your Account</h3>
                        <ul className="border-b pb-2">
                            <li
                                className="group"
                                onClick={() => {
                                    close();
                                    router.push("/profile/orders");
                                }}
                            >
                                My Orders
                                <ChevronRightIcon className="group-hover:text-gray-800" />
                            </li>
                            <li
                                className="group"
                                onClick={() => {
                                    close();
                                    router.push("/profile/wishlist");
                                }}
                            >
                                My Wishlist
                                <ChevronRightIcon className="group-hover:text-gray-800" />
                            </li>
                        </ul>

                        <h3>Categories</h3>
                        <ul className="border-b pb-2">
                            {categories.map((c) => (
                                <li key={c.slug} className="group">
                                    <Link
                                        href={`/browse?category=${encodeURIComponent(c.slug)}`}
                                        className="flex w-full items-center"
                                        onClick={close}
                                    >
                                        {c.name}
                                        <ChevronRightIcon className="group-hover:text-gray-800 ml-auto h-5 text-gray-500 stroke-[3]" />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <h3>
                            Programs & Features
                        </h3>
                        <ul className="border-b pb-2">
                            <li className="group">
                                Gift Cards
                                <ChevronRightIcon className="group-hover:text-gray-800" />
                            </li>
                            <li className="group">
                                Shop By Interest
                                <ChevronRightIcon className="group-hover:text-gray-800" />
                            </li>
                            <li className="group">
                                Amazon Live
                                <ChevronRightIcon className="group-hover:text-gray-800" />
                            </li>
                        </ul>

                        <h3>{session ? "Sign Out" : "Sign In"}</h3>
                        <ul className="border-b pb-2">
                            {session ? (
                                <li
                                    className="group"
                                    onClick={handleSignOut}
                                >
                                    Sign Out
                                    <ChevronRightIcon className="group-hover:text-gray-800" />
                                </li>
                            ) : (
                                <li
                                    className="group"
                                    onClick={() => {
                                        close();
                                        handleSignIn();
                                    }}
                                >
                                    Sign In
                                    <ChevronRightIcon className="group-hover:text-gray-800" />
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            {menu && (
                <div
                    onClick={close}
                    className="fixed inset-0 z-[90] bg-zinc-900/[0.85]"
                ></div>
            )}
        </>
    );
};

export default MenuSideBar;
