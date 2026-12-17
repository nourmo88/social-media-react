import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import z from "zod";
import axiosInstance from './../../Axios/Axiosinstance';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [eye, setEye] = useState(false);
    const [eye2, setEye2] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const navigate=useNavigate();
    // const handleRegister = (e) => {
    //     e.preventDefault();
    //     console.log("submit")

    //     // const nameInput = document.getElementById("name")! as HTMLInputElement;
    //     // const usernameInput = document.getElementById("userName")! as HTMLInputElement;
    //     // const emailInput = document.getElementById("email")! as HTMLInputElement;
    //     // const dateInput = document.getElementById("date")! as HTMLInputElement;
    //     // const genderInput = document.getElementById("gender")! as HTMLInputElement;
    //     // const passwordInput = document.getElementById("password")! as HTMLInputElement;
    //     // const repasswordInput = document.getElementById("rePassword")! as HTMLInputElement;

    //     // const data = {
    //     //     name: nameInput.value,
    //     //     username: usernameInput.value,
    //     //     email: emailInput.value,
    //     //     dateOfBirth: dateInput.value,
    //     //     gender: genderInput.value,
    //     //     password: passwordInput.value,
    //     //     rePassword: repasswordInput.value
    //     // }

    // }
    const schema = z.object({
        name: z.string().min(3, "MinLenght Must Be 3 Char").max(15, "MaxLenght Must at Maximum 15").nonempty("Must Fill This Field"),
        username: z.string().min(3, "MinLenght Must Be 3 Char").max(15, "MaxLenght Must at Maximum 15").nonempty("Must Fill This Field"),
        email: z.email("Enter Corrent Format of Email"),
        dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid Date").refine((date) => {
            const userdate = new Date(date);
            const now = new Date();
            now.setHours(0, 0, 0, 0);
            return userdate < now;
        }, "Can't Enter Future Date"),
        gender: z.enum(["male", "female"], "Input Must Be Male or Female ONLY"),
        password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password Must Start With Capital Latter and......"),
        rePassword: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Password Must Start With Capital Latter and......"),

    }).refine((object) => object.password === object.rePassword, {
        path: ["rePassword"],
        error: "Password and Repassword Must The Same"
    })
    type registerVlues = z.infer<typeof schema>
    const form = useForm<registerVlues>({
        defaultValues: {
            name: "",
            username: "",
            email: "",
            dateOfBirth: "",
            gender: undefined,//ممكن نشيلها 
            password: "",
            rePassword: ""
        },
        resolver: zodResolver(schema),
        mode: "all",
    });
    const handleRegister = async (values: any) => {
        setIsLoading(true);
        console.log(values);
        console.log("submit");
        try {
            const { data } = await axiosInstance.post("/users/signup", values);
            console.log(data.message);
            toast.success(data.message,{position:"top-right",autoClose:1000,closeOnClick:true})
            navigate("/login")
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log(error?.response?.data?.message);
            }
        }finally{
            setIsLoading(false);
        }
    }
    const { register, handleSubmit, formState, watch } = form;
    const passwordVal = watch("password");

    return (
        <section className="flex min-h-[calc(100vh-5rem)] justify-center px-4 py-10 sm:px-6">
            <div className="relative h-fit w-full max-w-2xl rounded-4xl border border-white/10 bg-[#111827]/92 p-6 shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur sm:p-8">
                <div className="absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-violet-400/70 to-transparent"></div>
                <div className="mb-7 text-center">
                    <h2 className="text-3xl font-bold text-white">Register</h2>
                </div>
                <form action="" onSubmit={handleSubmit(handleRegister)}>
                        <input {...register("name")} type="text" placeholder="Enter Your Name" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 text-white placeholder:text-slate-500" id="name" />
                        {formState.errors.name ? <p className="text-red-600 font-bold">{formState.errors.name.message}</p> : ""}
                        <input {...register("username")} type="text" placeholder="Enter Your User Name" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 text-white placeholder:text-slate-500" id="userName" />
                        {formState.errors.username ? <p className="text-red-600 font-bold">{formState.errors.username.message}</p> : ""}
                        <input {...register("email")} type="email" placeholder="Enter Your Email" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 text-white placeholder:text-slate-500" id="email" />
                        {formState.errors.email ? <p className="text-red-600 font-bold">{formState.errors.email.message}</p> : ""}
                        <input {...register("dateOfBirth")} type="date" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 text-white scheme-dark" id="date" />
                        {formState.errors.dateOfBirth ? <p className="text-red-600 font-bold">{formState.errors.dateOfBirth.message}</p> : ""}
                        <select {...register("gender")} defaultValue="Pick a color" className="select my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 text-white" id="gender">
                            <option>male</option>
                            <option>female</option>
                        </select>
                        {formState.errors.gender ? <p className="text-red-600 font-bold">{formState.errors.gender.message}</p> : ""}
                        <div className="relative">
                            <input {...register("password")} type={eye ? "text" : "password"} placeholder="Enter Your Password" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 pr-12 text-white placeholder:text-slate-500" id="password" />
                            {formState.errors.password ? <p className="text-red-600 font-bold">{formState.errors.password.message}</p> : ""}
                            {passwordVal ?
                                <span onClick={() => setEye(!eye)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"> {eye ? <FaEye /> : <FaEyeSlash />}  </span>
                                : ""}
                        </div>
                        <div className="relative">
                            <input {...register("rePassword")} type={eye2 ? "text" : "password"} placeholder="Enter Your Repassword" className="input my-3 h-12 w-full rounded-xl border-white/10 bg-white/5.5 px-4 pr-12 text-white placeholder:text-slate-500" id="rePassword" />
                            {formState.errors.rePassword ? <p className="text-red-600 font-bold">{formState.errors.rePassword.message}</p> : ""}
                            {passwordVal ?
                                <span onClick={() => setEye2(!eye2)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-white"> {eye2 ? <FaEye /> : <FaEyeSlash />}  </span>
                                : ""}                        </div>
                        <button
                        disabled={isLoading}
                        className="btn mt-5 h-12 w-full rounded-xl border-0 bg-violet-500 font-semibold text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-75">

                            {isLoading?<FaSpinner className="animate-spin"/>:"Create Account"}
                        </button>
                    </form>
            </div>
        </section>
    )
}
