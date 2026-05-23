import Footer from "@/components/Footer";
import Header from "@/components/Header/Header";
import RegisterPage from "@/components/User/RegisterPage";
import { getProviders } from "next-auth/react";

const Register = ({ providers }: any) => {
    return ( 
        <>
            <Header />
                <main className="bg-slate-100 w-full h-auto">
                    <RegisterPage providers={providers} />
                </main>
            <Footer />
        </>
     );
}
 
export default Register;

export const getServerSideProps = async () => {
    const providers = await getProviders();
    return{
        props: {
            providers: providers ?? []
        }
    }
}
