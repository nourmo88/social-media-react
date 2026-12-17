
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import z from "zod";
import axiosInstance from "../../Axios/Axiosinstance";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";

export default function ChangePassword() {

    const [eye, setEye] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate();
    const { setUserToken } = useContext(UserContext);

    const schema = z.object({
        password: z.string(),
        newPassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password Must Start With Capital Latter and......"),

    })

    type PasswordValues = z.infer<typeof schema>
    const form = useForm<PasswordValues>({
        defaultValues: {
            password: "",
            newPassword: "",
        },
        resolver: zodResolver(schema),
        mode: "all",
    });

    const handleChangePassword = async (values: any) => {
        console.log(values);
        console.log("submit");
        try {
            setIsLoading(true);
            const { data } = await axiosInstance.patch("/users/change-password", values);
            console.log(data)
            setUserToken(data.data.token);
            localStorage.setItem("userToken", data.data.token);
            toast.success(data.message, { position: "top-right", autoClose: 1000, closeOnClick: true })
            navigate("/profile")
        } catch (error) {
            if (axios.isAxiosError(error)) {
                //console.log(error?.response?.data?.message);
                toast.error(error?.response?.data?.message, { position: "top-right", autoClose: 1000, closeOnClick: true })

            }
        } finally {
            setIsLoading(false);
        }
    }
    const { register, handleSubmit, formState, watch } = form;
    const passwordVal = watch("password");


    return (
        <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-10 sm:px-6">
            <div className="relative w-full max-w-md rounded-4xl border border-white/10 bg-[#111827]/92 p-6 shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur sm:p-8">
                <div className="absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-blue-400/70 to-transparent"></div>
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold text-white">Change Your Password</h2>
                </div>
                <form action="" onSubmit={handleSubmit(handleChangePassword)}>

                    <input {...register("password")} type="password" placeholder="Enter Your old Password" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 text-white placeholder:text-slate-500" />

                    <div className="relative">
                        <input {...register("newPassword")} type={eye ? "text" : "password"} placeholder="Enter Your new Password" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 pr-12 text-white placeholder:text-slate-500"  />
                        {formState.errors.newPassword ? <p className="text-red-600 font-bold">{formState.errors.newPassword.message}</p> : ""}
                        {passwordVal ?
                            <span onClick={() => setEye(!eye)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"> {eye ? <FaEye /> : <FaEyeSlash />}  </span>
                            : ""}
                    </div>

                    <button
                        disabled={isLoading}
                        className="btn mt-5 h-12 w-full rounded-xl border-0 bg-blue-500 font-semibold text-white hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-75">
                        {isLoading ? <FaSpinner className="animate-spin" /> : "Change"}
                    </button>
                </form>
            </div>
        </section>)
}
