import { useParams } from "react-router-dom";
import axiosInstance from "../../Axios/Axiosinstance";
import { useQuery } from "@tanstack/react-query";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";
import { FiUsers } from "react-icons/fi";
import type { PostType } from "../../types/post.Type";
import CardPost from "../CardPost/CardPost";


export default function UserProfile() {
    ////////////////////////////////////////////////////////
    // User Profile

    const { id } = useParams()
    var GetUserData = () => {
        return axiosInstance.get(`/users/${id}/profile`);
    }

    const { data: user, isLoading, isError, error } = useQuery({
        queryKey: ["User"],
        queryFn: GetUserData,
        select: (data) => data?.data?.data?.user
    })
    //console.log(user)


    //////////////////////////////////////////////////////////////////
    // Get UserPosts
    const GetUserPosts = () => {
        return axiosInstance.get(`/users/${user.id}/posts`);
    }

    const { data: Userposts, isLoading: isLoadingUserPosts, isError: isErrorUserPosts, error: UserPostsError } = useQuery({
        queryKey: ["UserPosts"],
        queryFn: GetUserPosts,
        select: (data) => data?.data?.data?.posts
    })
    //console.log(Userposts)
    if (isLoadingUserPosts) {
        return <Loading />
    }

    if (isErrorUserPosts) {
        return <>
            <Error error={UserPostsError?.message} />
        </>
    }
    const details: boolean = true;

    if (isLoading) {
        return <Loading />
    }

    if (isError) {
        return <>
            <Error error={error?.message} />
        </>
    }



    return (
        <>
            <section className="mx-auto w-full max-w-[90%] px-4 py-10 sm:px-6 sm:py-12">
                <div className="overflow-hidden p-4 border border-white/10 ">
                    <div className="px-6 pb-7 sm:px-8 sm:pb-9">
                        <div className="flex-wrap sm:flex-row md:flex items-center justify-between mt-12">
                            <div className="flex justify-center items-center">
                                <div className="flex-row justify-center">
                                    <div className="size-32 mx-auto shrink-0 overflow-hidden rounded-full border-4 border-[#101729] shadow-xl">
                                        {user.photo && (
                                            <img
                                                className="size-32 object-cover"
                                                src={user.photo}
                                                alt={`${user.name}'s profile`}
                                            />
                                        )}
                                    </div>

                                </div >
                            </div >

                            <div className=" flex md:space-x-10 py-6 sm:py-4 md:p-0 justify-center items-center">
                                <div className="px-5 sm:px-4">
                                    <p className=" text-2xl">Followers</p>
                                    <div className="flex items-center justify-center space-x-2">
                                        <span className=" text-blue-300">
                                            <FiUsers aria-hidden="true" />
                                        </span>
                                        <p className="text-lg text-white">{user.followersCount}</p>
                                    </div>
                                </div>
                                <div className="px-5 sm:px-4">
                                    <p className=" text-2xl">Following</p>
                                    <div className="flex items-center justify-center space-x-2">
                                        <span className=" text-violet-300">
                                            <FiUsers aria-hidden="true" />
                                        </span>
                                        <p className="text-lg text-white">{user.followingCount}</p>
                                    </div>
                                </div>
                            </div>
                        </div >
                        <div className="mt-6 flex-wrap sm:flex-row md:flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/2.5 p-4">
                            <div className="min-w-0">
                                <div className="pb-1">
                                    <h2 className="text-xl font-semibold text-white sm:text-2xl">{user.name}</h2>
                                    <p className="mt-1 text-sm text-slate-400">@{user.username}</p>
                                </div>

                                <p className="mt-1 truncate text-sm font-medium text-slate-200">{user.email}</p>
                            </div>

                        </div>
                    </div >
                </div >
            </section >
            {Userposts &&
                <>
                    <h2 className="w-fit mx-auto p-10 text-3xl">{user.name} Posts</h2>
                    <section className="min-h-screen px-4 sm:px-6">
                        {Userposts?.map((post: PostType) => (
                            <CardPost post={post} key={post._id} details={details} />))}
                    </section>
                </>
            }
        </>
    )
}
