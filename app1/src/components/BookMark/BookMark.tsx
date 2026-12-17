import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../Axios/Axiosinstance";
import type { PostType } from "../../types/post.Type";
import CardPost from "../CardPost/CardPost";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";

export default function BookMark() {

    const GetBookMarks = () => {
        return axiosInstance.get(`/users/bookmarks`);
    }

    const { data: posts, isLoading, isError, error } = useQuery({
        queryKey: ["bookMarks"],
        queryFn: GetBookMarks,
        select: (data) => data?.data?.data?.bookmarks
    })

    //console.log(posts)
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
            <section className="min-h-screen px-4 sm:px-6">
                {posts?.map((post: PostType) => (
                    <CardPost post={post} key={post._id} details={details} />))}
            </section>
        </>
    )
}
