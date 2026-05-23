import Footer from "@/components/Footer";
import Header from "@/components/Header/Header";
import SignInPage from "@/components/User/SignInPage";
import { getCsrfToken, getProviders } from "next-auth/react";

const SignIn = ({ providers, csrfToken, callbackUrl }: any) => {
    return ( 
        <>
            <Header />
                <main className="bg-slate-100 w-full h-auto">
                    <SignInPage providers={providers} csrfToken={csrfToken} callbackUrl={callbackUrl}/>
                </main>
            <Footer />
        </>
     );
}
 
export default SignIn;

export const getServerSideProps = async (context: any) => {
    const providers = await getProviders();
    const csrfToken = await getCsrfToken(context);
    const callbackUrl = context?.query?.callbackUrl || "/";
    return {
        props: {
            providers: providers ?? [],
            csrfToken: csrfToken ?? "",
            callbackUrl,
        }
    }
}
