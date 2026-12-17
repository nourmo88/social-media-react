import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FiCamera, FiKey, FiUsers } from "react-icons/fi";
import axiosInstance from "../../Axios/Axiosinstance";
import Error from "../Error/Error";
import Loading from "../Loading/Loading";
import { useRef } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import type { PostType } from "../../types/post.Type";
import CardPost from "../CardPost/CardPost";

export default function Profile() {

  /////////////////////////////////////////////////////////
  // update profile photo

  const queryClient = useQueryClient();
  const ImgInput = useRef<HTMLInputElement>(null);

  const preparePhoto = () => {
    if (!ImgInput?.current?.files?.[0]) {
      return
    }
    const body = ImgInput.current?.files?.[0];
    const formData = new FormData();
    if (body) {
      formData.append('photo', body)
    }
    return formData
  }

  const PutPhoto = () => {
    return axiosInstance.put(`/users/upload-photo`, preparePhoto());
  }

  const { mutate } = useMutation({
    mutationFn: PutPhoto,
    onSuccess: () => {
      toast.success("Update Profile Photo successfully", { position: "top-right", autoClose: 1000, closeOnClick: true })
      queryClient.invalidateQueries({ queryKey: ["profile"] })
      queryClient.invalidateQueries({ queryKey: ["posts"] })

    },
    onError: () => {
      toast.error("Failed to Update Profile Photo. Please try again!!", { position: "top-right", autoClose: 1000, closeOnClick: true })
    }
  })

  ////////////////////////////////////////////////////////////////////
  // Profile Data

  const getProfile = () => {
    return axiosInstance.get(`/users/profile-data`);
  }

  const { data: user, isError, isLoading, error } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    select: (data) => data?.data?.data.user
  })


  //////////////////////////////////////////////////////////
  // Get my posts

  const GetMyPosts = () => {
    return axiosInstance.get(`/users/${user.id}/posts`);
  }

  const { data: Myposts, isLoading: isLoadingMyPosts, isError: isErrorMyPosts, error: MyPostsError } = useQuery({
    queryKey: ["MyPosts"],
    queryFn: GetMyPosts,
    select: (data) => data?.data?.data?.posts
  })
  console.log(Myposts)
  //console.log(posts)
  if (isLoadingMyPosts) {
    return <Loading />
  }

  if (isErrorMyPosts) {
    return <>
      <Error error={MyPostsError?.message} />
    </>
  }
  const details: boolean = true;

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <Error error={error.message} />;
  }

  // console.log(user.id)



  return (<>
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
                <label htmlFor="Profilephoto" className="w-fit cursor-pointer flex items-center mx-auto gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 hover:bg-blue-400"
                >
                  <input
                    onChange={() => mutate()} ref={ImgInput}
                    id="Profilephoto"
                    hidden
                    type="file"
                  />
                  <FiCamera aria-hidden="true" />
                  Edit profile photo
                </label>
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
            <div className="pt-6 sm:pt-4 md:p-0">
              <Link to={"/ChangePassword"}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-red-500"
              >
                <FiKey aria-hidden="true" />
                Change password
              </Link>

            </div>
          </div>
        </div >
      </div >
    </section >

    {Myposts &&
      <>
        <h2 className="w-fit mx-auto p-10 text-3xl">My Posts</h2>
        <section className="min-h-screen px-4 sm:px-6">
          {Myposts?.map((post: PostType) => (
            <CardPost post={post} key={post._id} details={details} />))}
        </section>
      </>
    }
  </>

  );
}
