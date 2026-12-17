// import { useEffect, useState } from "react";
//import dayjs from "dayjs";
import axiosInstance from "../../Axios/Axiosinstance";
import type { PostType } from "../../types/post.Type";
import CardPost from "../CardPost/CardPost";
import Error from "../Error/Error";
import Loading from "../Loading/Loading";
import { useQuery } from "@tanstack/react-query";
import PostCreation from "../PostCreation/PostCreation";
//import { toast } from "react-toastify/unstyled";

export default function Home() {

    // const [posts, setPosts] = useState([]);
    // const [isLoading, setIsLoading] = useState(false)
    // const [isError, setIsError] = useState(false)

    // const getAllPosts = async () => {
    //     try {
    //         setIsLoading(true);
    //         const { data } = await axiosInstance.get("/posts");
    //         if (data.message === "success") {
    //             console.log(data);
    //             console.log(data.data.posts);
    //             setPosts(data.data.posts);
    //         }
    //     }
    //     catch (error) {
    //         if (axios.isAxiosError(error)) {
    //             console.log(error?.response?.data?.message);
    //             setIsError(error?.response?.data?.message);
    //             //toast.error(error?.response?.data?.message, { position: "top-right", autoClose: 1000, closeOnClick: true })
    //         }
    //     }finally {
    //         setIsLoading(false);
    //     }
    // }

    // useEffect(() => {
    //     getAllPosts();
    // }, [])

    // if(isLoading){
    //     return <Loading />
    // }
    // if(isError){
    //     return <>
    //     <div className="w-[60%] text-center p-6 rounded-3xl bg-red-600 mx-auto my-20">
    //         <h2 className="text-white text-[30px] font-bold">{isError}</h2>
    //     </div>
    //     </>
    // }

    const getAllposts = () => {
        return axiosInstance.get(`/posts`);
    }
    const { data, isError, isLoading, error } = useQuery({
        queryKey: ["posts"],
        queryFn: getAllposts,
        select: (data) => data?.data?.data.posts
    })

    if (isLoading) {
        return <Loading />
    }

    if (isError) {
        return <>
            <Error error={error.message} />
        </>
    }
    const details: boolean = true;

    return (
        <>
            <PostCreation />
            <section className="min-h-screen px-4 sm:px-6">
                {data?.map((post: PostType) => (
                    <CardPost post={post} key={post._id} details={details} />))}
            </section>
        </>
    )
}
