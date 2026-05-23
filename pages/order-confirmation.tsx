import { useRouter } from "next/router";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import { CheckBadgeIcon, TruckIcon, ArrowPathIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

const OrderConfirmation = () => {
    const router = useRouter();
    const { orderId, total, email, emailSent } = router.query;
    const { data: session } = useSession();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <>
                <Header title="Order Confirmation" />
                <main className="min-h-screen bg-gray-100 py-16 flex items-center justify-center">
                    <div className="flex flex-col items-center">
                        <ArrowPathIcon className="w-16 h-16 text-amazon-orange animate-spin" />
                        <p className="mt-4 text-xl text-gray-600">Processing your order...</p>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const displayOrderId = orderId || "ORD-" + Math.floor(100000 + Math.random() * 900000).toString();
    const displayTotal = total || "0.00";
    const displayEmail = email || session?.user?.email || "demo@example.com";

    return (
        <>
            <Header title="Order Confirmation" />
            <main className="min-h-screen bg-gray-100 py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-xl p-8 shadow-lg">
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                                <CheckBadgeIcon className="w-10 h-10 text-green-500" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">Thank You for Your Order!</h1>
                            <p className="text-lg text-gray-600 mb-8">Your order has been placed successfully.</p>
                        </div>

                        <div className="border-t border-b border-gray-200 py-8 my-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="font-semibold text-gray-700 mb-2">Order ID</h3>
                                    <p className="text-2xl font-mono text-amazon-orange">{displayOrderId}</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-700 mb-2">Order Total</h3>
                                    <p className="text-2xl font-bold text-gray-800">${displayTotal}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-6 mb-8">
                            <div className="flex items-start gap-4">
                                <TruckIcon className="w-10 h-10 text-blue-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-2">What&apos;s Next?</h3>
                                    <ul className="text-gray-600 space-y-1">
                                       
                                        <li>• Your order will be processed within 24 hours</li>
                                        <li>• You can track your order in Your Account</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {emailSent !== "true" && (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
                                <h4 className="font-semibold text-amber-800 mb-2">⚠️ Email Not Sent - Check These Steps:</h4>
                                
                                <div className="space-y-4">
                                    <div>
                                        <h5 className="font-semibold text-amber-700 text-sm mb-1">1️⃣ Verify Your Email in Resend</h5>
                                        <p className="text-amber-600 text-xs mb-2">
                                            You <strong>MUST</strong> verify <code>sps976130@gmail.com</code> in your Resend dashboard!
                                        </p>
                                        <a 
                                            href="https://resend.com/domains" 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-amber-700 text-xs underline"
                                        >
                                            Go to Resend → Domains → Verify email
                                        </a>
                                    </div>
                                    
                                    <div>
                                        <h5 className="font-semibold text-amber-700 text-sm mb-1">2️⃣ Restart Your Dev Server</h5>
                                        <p className="text-amber-600 text-xs">
                                            After adding <code>RESEND_API_KEY</code>, you <strong>MUST</strong> restart <code>npm run dev</code>!
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h5 className="font-semibold text-amber-700 text-sm mb-1">3️⃣ Check Console Logs</h5>
                                        <p className="text-amber-600 text-xs">
                                            Open your browser&apos;s DevTools (F12) → Console, and place an order to see what&apos;s happening!
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h5 className="font-semibold text-amber-700 text-sm mb-1">4️⃣ Check Resend Dashboard</h5>
                                        <a 
                                            href="https://resend.com/emails" 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-amber-700 text-xs underline"
                                        >
                                            Go to Resend → Emails to see if emails are being sent
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/profile/orders">
                                <button className="px-8 py-3 bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark font-semibold rounded-full hover:opacity-90 transition">
                                    View Your Orders
                                </button>
                            </Link>
                            <Link href="/">
                                <button className="px-8 py-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-50 transition">
                                    Continue Shopping
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default OrderConfirmation;
