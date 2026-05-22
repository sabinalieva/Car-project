// React
import { useState } from "react";

// RTK Query
import { useLoginMutation } from "@/redux/services/admin/authApi";

// React Router
import { replace, useNavigate } from "react-router";


// Toast
import toast from "react-hot-toast";


export const LoginPage = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const [loginMutation] = useLoginMutation();

    const handleSubmit = async () => {
        if (!email.trim() || !password.trim()) {
            toast.error("All fields are required");
            return;
        }

        try {
            const res = await loginMutation({
                email, password
            }).unwrap();

            localStorage.setItem("token", res.token);
            navigate("/admin", replace);

        } catch (error) {
            console.log(error);
            toast.error(error?.data?.message);
        }
    }

    return (
        <main className="flex-1 flex items-center justify-center p-6 pt-24">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute top-[60%] -right-[5%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-3xl"></div>
            </div>
            <div className="w-full max-w-110 z-10">
                <div
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-none p-8 md:p-10">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-primary text-3xl">car_rental</span>
                        </div>
                        <h1 className="text-slate-900 dark:text-white text-2xl font-extrabold tracking-tight">Welcome Back
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 text-center">Enter your credentials to
                            manage the dealership.</p>
                    </div>
                    <form className="space-y-5">
                        <div className="flex flex-col gap-2">
                            <label className="text-slate-700 dark:text-slate-200 text-sm font-semibold">Email
                                Address</label>
                            <div className="relative group">
                                <input
                                    onInput={({ target }) => setEmail(target.value)}
                                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-12 px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="e.g., admin@dealership.com" type="email" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center">
                                <label className="text-slate-700 dark:text-slate-200 text-sm font-semibold">Password</label>
                            </div>
                            <div className="flex w-full items-stretch rounded-lg group">
                                <input
                                    onInput={({ target }) => setPassword(target.value)}
                                    className="flex w-full min-w-0 flex-1 rounded-l-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-12 px-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 border-r-0 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-r-0 focus:border-primary transition-all"
                                    placeholder="••••••••" type="password" />
                                <div
                                    className="flex border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 items-center justify-center px-3 rounded-r-lg border-l-0 text-slate-400 hover:text-primary cursor-pointer transition-colors">
                                    <span className="material-symbols-outlined text-xl">visibility</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between py-1">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary/20 transition-all cursor-pointer"
                                    type="checkbox" />
                                <span
                                    className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">Remember
                                    me</span>
                            </label>
                            <a className="text-xs font-bold text-primary hover:underline underline-offset-4" href="#">Forgot
                                Password?</a>
                        </div>
                        <button
                            onClick={handleSubmit}
                            className="w-full flex items-center justify-center gap-2 rounded-lg h-12 bg-primary text-white text-sm font-bold shadow-lg shadow-primary/30 hover:brightness-105 active:scale-[0.98] transition-all mt-2"
                            type="button">
                            <span>Sign In</span>
                            <span className="material-symbols-outlined text-lg">login</span>
                        </button>
                    </form>
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-200 dark:border-slate-800"></span>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white dark:bg-slate-900 px-2 text-slate-500">Authorized Access Only</span>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-xs">
                            Don't have an account?
                            <a className="text-primary font-bold hover:underline underline-offset-4 ml-1" href="#">Contact
                                your Administrator</a>
                        </p>
                    </div>
                </div>
                <p className="mt-8 text-center text-slate-400 text-[10px] uppercase tracking-widest">
                    © 2024 AutoDrive Systems Inc. All Rights Reserved.
                </p>
            </div>
        </main>
    )
};