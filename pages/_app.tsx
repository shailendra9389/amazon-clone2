import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { persistor, store } from "../redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { SessionProvider } from "next-auth/react";
import DialogModal from "@/components/dialogModal";
import { useEffect } from "react";
import { useRouter } from "next/router";
import MenuSideBar from "@/components/Header/MenuSidebar";

export default function App({
    Component,
    pageProps: { session, ...pageProps },
}: AppProps) {
    const router = useRouter();

    useEffect(() => {
        const reloadKey = "__next_chunk_reload";
        try {
            if (typeof window !== "undefined") {
                const alreadyReloaded = sessionStorage.getItem(reloadKey) === "1";
                if (alreadyReloaded) {
                    sessionStorage.removeItem(reloadKey);
                }
            }
        } catch (e) {
        }

        const shouldReloadForChunkError = (err: any) => {
            const msg =
                err?.message ||
                err?.reason?.message ||
                (typeof err === "string" ? err : "") ||
                "";
            return (
                msg.includes("ChunkLoadError") ||
                msg.includes("Loading chunk") ||
                msg.includes("/_next/static/chunks") ||
                msg.includes("_app.js")
            );
        };

        const reloadOnce = () => {
            try {
                sessionStorage.setItem(reloadKey, "1");
            } catch (e) {
            }
            window.location.reload();
        };

        const onRouteError = (err: any) => {
            try {
                if (!shouldReloadForChunkError(err)) return;
                if (sessionStorage.getItem(reloadKey) === "1") return;
                reloadOnce();
            } catch (e) {
                reloadOnce();
            }
        };

        const onUnhandledRejection = (event: PromiseRejectionEvent) => {
            onRouteError(event);
        };

        router.events.on("routeChangeError", onRouteError);
        window.addEventListener("unhandledrejection", onUnhandledRejection);

        return () => {
            router.events.off("routeChangeError", onRouteError);
            window.removeEventListener("unhandledrejection", onUnhandledRejection);
        };
    }, [router.events]);

    return (
        <SessionProvider session={session}>
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <div>
                        <Component {...pageProps} />
                        <MenuSideBar />
                        <DialogModal />
                    </div>
                </PersistGate>
            </Provider>
        </SessionProvider>
    );
}
