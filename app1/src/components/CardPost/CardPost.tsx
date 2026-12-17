import { BsShare, BsThreeDotsVertical } from "react-icons/bs";
import type { PostType, TopComment } from "../../types/post.Type";
import { AiOutlineLike } from "react-icons/ai";
import { FiMessageCircle } from "react-icons/fi";
import dayjs from 'dayjs'
import relativeTime from "dayjs/plugin/relativeTime"
import SingleComment from "../SingleComment/SingleComment";
import { Link } from "react-router-dom";
import Loading from "../Loading/Loading";
import CommentCreation from "../CommentCreation/CommentCreation";
dayjs.extend(relativeTime)
import { FaRegBookmark } from "react-icons/fa";
import { TbEdit } from "react-icons/tb";
import { TbTrashXFilled } from "react-icons/tb";
import { useContext, useRef, useState } from "react";
import { UserContext } from "../../Context/UserContext";
import axiosInstance from "../../Axios/Axiosinstance";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Button, Modal } from "@heroui/react";
import { IoMdCloseCircleOutline, IoMdImage } from "react-icons/io";
import { AiFillLike } from "react-icons/ai";
import { BsFillBookmarkFill } from "react-icons/bs";
import SharedPost from "../SharedPost/SharedPost";
import Error from "../Error/Error";
import type { UserType } from "../../types/User.Type";

interface CardPostType {
    post: PostType,
    details?: boolean,
    comments?: TopComment[],
    IsCommentsError?: boolean | null,
    commentError?: Error | null,
    LoadingComments?: boolean | null,
    inDetails?: boolean,
}

export default function CardPost({ post, details, comments, IsCommentsError, commentError, LoadingComments, inDetails }: CardPostType) {
    //console.log(post.id)
    /////////////////////////////////////////////////////////
    //Update

    const [isOpen, setIsOpen] = useState(false);
    const [isOpenShare, setIsOpenShare] = useState(false);
    const [isUploadImg, setIsUploadImg] = useState<string | null>(null);
    const TextInput = useRef<HTMLTextAreaElement>(null);
    const TextInputShare = useRef<HTMLTextAreaElement>(null);
    const ImgInput = useRef<HTMLInputElement>(null);

    function MakeData() {
        if (!TextInput.current && !ImgInput.current) {
            return
        }
        let textPost = null;
        let imagePost = null;
        if (TextInput) {
            textPost = TextInput?.current?.value;
        }
        if (ImgInput) {
            imagePost = ImgInput?.current?.files?.[0]
        }
        const formData = new FormData();

        formData.append("body", textPost || "");
        if (imagePost) {
            formData.append("image", imagePost);
        }
        return formData;
    }

    const HandleImagePreview = (e: React.ChangeEvent<HTMLInputElement>) => {
        const img = e.target.files?.[0]
        if (!img) {
            return
        }
        const path = URL.createObjectURL(img);
        setIsUploadImg(path)
    }

    const UpdatePost = () => {
        return axiosInstance.put(`/posts/${post.id}`, MakeData())
    }

    const { mutate: UpdateMutate } = useMutation({
        mutationFn: UpdatePost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["Details"] })
            toast.success("Post Updated successfully", { position: "top-right", autoClose: 1000, closeOnClick: true })
        },
        onError: () => {
            toast.error("Failed to Update post", { position: "top-right", autoClose: 1000, closeOnClick: true })
        }
    })


    //////////////////////////////////////////////////////////////'
    //Delete

    const { MyID } = useContext(UserContext);
    const queryClient = useQueryClient();

    const DeletePost = () => {
        return axiosInstance.delete(`/posts/${post.id}`)
    }
    const { mutate } = useMutation({
        mutationFn: DeletePost,
        onSuccess: () => {
            toast.success("Post Deleted successfully", { position: "top-right", autoClose: 1000, closeOnClick: true })
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["Details"] })

        },
        onError: () => {
            toast.error("Failed to Delete Post. Please try again!!", { position: "top-right", autoClose: 1000, closeOnClick: true })
        }
    })

    /////////////////////////////////////////////////////////////
    //Like and unlike

    const isLike = post.likes.includes(MyID);

    const likePost = () => {
        return axiosInstance.put(`/posts/${post.id}/like`)
    }
    const { mutate: likeAndUnlike } = useMutation({
        mutationFn: likePost,
        onSuccess: () => {
            if (isLike) {
                toast.success("unLike", { position: "top-right", autoClose: 1000, closeOnClick: true })
            } else {
                toast.success("Like Post", { position: "top-right", autoClose: 1000, closeOnClick: true })
            }
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["Details"] })
        },
        onError: () => {
            toast.error("Failed to Like Post. Please try again!!", { position: "top-right", autoClose: 1000, closeOnClick: true })
        }
    })

    ///////////////////////////////////////////////////////////////////////
    //Book and Unbook

    const bookMark = () => {
        return axiosInstance.put(`/posts/${post.id}/bookmark`)
    }
    const { mutate: bookAndUnbook } = useMutation({
        mutationFn: bookMark,
        onSuccess: () => {
            if (post.bookmarked) {
                toast.success("unSave Post", { position: "top-right", autoClose: 1000, closeOnClick: true })
            } else {
                toast.success("Saved Post", { position: "top-right", autoClose: 1000, closeOnClick: true })
            }
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["Details"] })
        },
        onError: () => {
            toast.error("Failed to save Post. Please try again!!", { position: "top-right", autoClose: 1000, closeOnClick: true })
        }
    })


    ////////////////////////////////////////////////////////////////
    //reshare

    const prepareDataShare = () => {
        const body = TextInputShare.current?.value;
        const formData = new FormData();
        if (body) {
            formData.append('body', body)
        }
        return formData
    }
    const sharePost = () => {
        return axiosInstance.post(`/posts/${post.id}/share`, prepareDataShare())
    }
    const { mutate: Sharing } = useMutation({
        mutationFn: sharePost,
        onSuccess: () => {
            toast.success("Shared Post successfully", { position: "top-right", autoClose: 1000, closeOnClick: true })
            queryClient.invalidateQueries({ queryKey: ["posts"] })
            queryClient.invalidateQueries({ queryKey: ["Details"] })
        },
        onError: () => {
            toast.error("Failed to Share Post. Please try again!!", { position: "top-right", autoClose: 1000, closeOnClick: true })
        }
    })

    //////////////////////////////////////////////////////////////////
    // Get all likes

    const AllLikes = () => {
        return axiosInstance.get(`/posts/${post.id}/likes?page=1&limit=20`);
    }

    const { data: likes, isLoading: LoadingLikes, isError: IsLikesError, error: LikeError } = useQuery({
        queryKey: ["AllLikes"],
        queryFn: AllLikes,
        select: (data) => data?.data?.data?.likes
    })
    //console.log(likes);

    if (LoadingLikes) {
        return <Loading />;
    }

    if (IsLikesError) {
        return (
            <Error error={LikeError} />
        );
    }
    return (
        <>
            <div className={post.likesCount !== 0 ? "flex flex-wrap justify-evenly items-start w-full " : ""}>
                {post.likesCount !== 0 && inDetails &&
                    <>
                        <div className="w-[20%] py-6 my-10 mx-auto rounded-4xl border border-white/10 bg-white/[0.035] text-center shadow-[0_30px_80px_rgba(0,0,0,.28)]">
                            <h2 className="text-2xl font-bold pb-6">Likes</h2>
                            {/* {likes.map()} */}
                            {likes.map((UserLike: UserType) => <div className="flex gap-2 items-center justify-center w-[80%] mx-auto py-2 mb-2 border border-gray-500 rounded-2xl">
                                <div className="forimg overflow-hidden">
                                    <img className="rounded-full w-12 h-12 " src={UserLike.photo} alt={UserLike.name} />
                                </div>
                                <div className="foruser text-start">
                                    <h3 className="text-[14px] font-bold text-white mb-1">{UserLike.name}</h3>
                                    <div className="flex gap-1 items-center">
                                        <p className="text-[12px] text-gray-400">{UserLike.username}</p>
                                    </div>
                                </div>
                            </div>)}
                        </div>
                    </>
                }
                <div className="card relative mx-auto py-6 px-0 my-10 w-full max-w-4xl rounded-4xl border border-white/10 bg-white/[0.035] text-center shadow-[0_30px_80px_rgba(0,0,0,.28)] sm:w-[70%] md:w-[60%]">
                    <div className="">
                        <div className="flex items-center justify-between px-6">
                            <div className="header flex gap-5 items-center">
                                <div className="forimg overflow-hidden">
                                    <Link to={`/users/${post.user._id}/profile`}>
                                        <img className="rounded-full w-12 h-12 cursor-pointer" src={post.user.photo} alt={post.user.name} />
                                    </Link>
                                </div>
                                <div className="foruser text-start">
                                    <Link to={`/users/${post.user._id}/profile`}>
                                        <h3 className="text-[14px] font-bold text-white mb-1  cursor-pointer">{post.user.name}</h3>
                                    </Link>
                                    <div className="flex gap-1 items-center">
                                        <p className="text-[12px] text-gray-400">{post.user.username}</p>
                                        <p className="text-[14px] text-gray-400">•</p>
                                        <span className="text-[10px] text-gray-400">{dayjs(post.createdAt).fromNow()}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="m-1 flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-gray-500 transition-all duration-100 hover:scale-105 hover:text-white">
                                    <BsThreeDotsVertical className="text-[20px]" />
                                </div>
                                <ul tabIndex={-1} className="dropdown-content menu bg-black rounded-box z-1 md:w-40 w-fit shadow-sm">
                                    <li className=""><button onClick={() => bookAndUnbook()}>
                                        {post.bookmarked ? <>
                                            <BsFillBookmarkFill />
                                            unSave Post
                                        </> : <>

                                            <FaRegBookmark />
                                            Save Post</>}
                                    </button></li>
                                    {MyID === post.user._id && <>
                                        <li className=""><button onClick={() => setIsOpen(true)}>
                                            <TbEdit />
                                            Edit Post
                                        </button></li>
                                        <li className="text-red-600"><button onClick={() => mutate()}>
                                            <TbTrashXFilled />
                                            Delete Post
                                        </button></li>
                                    </>}
                                </ul>
                            </div>
                        </div>

                        <Modal isOpen={isOpen} onOpenChange={() => setIsOpen(false)}>
                            <Modal.Backdrop className="bg-black/70 backdrop-blur-sm">
                                <Modal.Container>
                                    <Modal.Dialog className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#111827]/95 p-6 text-white shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur-xl">
                                        <Modal.CloseTrigger />
                                        <Modal.Header className="mb-5 border-b border-white/10 pb-4">
                                            <Modal.Heading className="text-xl font-bold text-white">Update Post Post</Modal.Heading>
                                        </Modal.Header>
                                        <Modal.Body>
                                            <textarea placeholder="Update Post" defaultValue={post.body} ref={TextInput} className="textarea textarea-bordered min-h-14 w-full resize-none rounded-xl border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20" />
                                            {(isUploadImg || post.image) && (
                                                <div className="relative py-4">
                                                    {isUploadImg && (
                                                        <IoMdCloseCircleOutline
                                                            onClick={() => {
                                                                setIsUploadImg(null);
                                                                if (ImgInput.current) {
                                                                    ImgInput.current.value = "";
                                                                }
                                                            }}
                                                            className="absolute cursor-pointer text-white top-6 right-3 text-[30px] z-10"
                                                        />
                                                    )}

                                                    <img
                                                        alt="post photo"
                                                        className="aspect-square w-full rounded-2xl object-cover"
                                                        src={isUploadImg || post.image}
                                                    />
                                                </div>
                                            )}
                                        </Modal.Body>
                                        <Modal.Footer className="mt-5 flex items-center justify-between">
                                            <label htmlFor="test" className="cursor-pointer ">
                                                <IoMdImage className="text-[30px]" />
                                                <input onChange={HandleImagePreview} ref={ImgInput} hidden type="file" id="test" />
                                            </label>
                                            <Button onClick={() => UpdateMutate()} className="w-[50%] rounded-xl border-0 bg-blue-500 px-5 font-semibold text-white hover:bg-blue-400" slot="close">
                                                Update Post
                                            </Button>
                                        </Modal.Footer>
                                    </Modal.Dialog>
                                </Modal.Container>
                            </Modal.Backdrop>
                        </Modal>

                        {post.body &&
                            <div className="card-body px-8 pt-6 pb-0">
                                <h2 className="card-title">{post.body}</h2>
                            </div>
                        }
                        {post.image && <figure className="w-full pt-6">
                            <img
                                className="w-full"
                                src={post.image}
                                alt={post.body} />
                        </figure>}
                        {post.isShare && post.sharedPost && <SharedPost post={post.sharedPost} />}
                        <div className="info flex justify-between items-center px-6 pt-6">
                            <div className="text-gray-500 cursor-pointer hover:text-white transition-all duration-100">
                                <Link to={`/postdetails/${post.id}`}>
                                    {post.likesCount} Likes
                                </Link>
                            </div>
                            <div className="flex gap-4 items-center">
                                <span className="text-gray-500">
                                    {post.sharesCount} Shares
                                </span>
                                <p className="text-[14px] text-gray-400">•</p>
                                <span className="text-gray-500 cursor-pointer hover:text-white transition-all duration-100">
                                    <Link to={`/postdetails/${post.id}`}>
                                        {post.commentsCount} Comments
                                    </Link>
                                </span>
                                {details && <>
                                    <p className="text-[14px] text-gray-400">•</p>
                                    <p className="text-blue-400 cursor-pointer hover:text-blue-600 transition-all duration-100">
                                        <Link to={`/postdetails/${post.id}`}>
                                            View Details
                                        </Link>
                                    </p>
                                </>}

                            </div>
                        </div>
                        <div className="w-full h-px bg-gray-600 mt-6"></div>
                        <div className="footer px-6 pt-6 pb-2 flex items-center justify-evenly">
                            <div onClick={() => likeAndUnlike()} className="forlike flex gap-4 items-center cursor-pointer hover:text-gray-500 transition-all duration-100 group">
                                {isLike ? <AiFillLike className="text-[18px] text-blue-400" /> : <AiOutlineLike className="text-[18px]" />}
                                <span className="text-white font-bold group-hover:text-gray-500 transition-all duration-100">Like</span>
                            </div>
                            <div className="forcomment flex gap-4 items-center cursor-pointer hover:text-gray-500 transition-all duration-100 group">
                                <FiMessageCircle className="text-[18px]" />
                                <span className="text-white font-bold group-hover:text-gray-500 transition-all duration-100">
                                    <Link to={`/postdetails/${post.id}`}>
                                        Comment
                                    </Link>
                                </span>
                            </div>
                            <div onClick={() => setIsOpenShare(true)} className="forshare flex gap-4 items-center cursor-pointer hover:text-gray-500 transition-all duration-100 group">
                                <BsShare className="text-[18px]" />
                                <span className="text-white font-bold group-hover:text-gray-500 transition-all duration-100">
                                    Share
                                </span>
                            </div>

                            <Modal isOpen={isOpenShare} onOpenChange={() => setIsOpenShare(false)}>
                                <Modal.Backdrop className="bg-black/70 backdrop-blur-sm">
                                    <Modal.Container>
                                        <Modal.Dialog className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#111827]/95 p-6 text-white shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur-xl">
                                            <Modal.CloseTrigger />
                                            <Modal.Header className="mb-5 border-b border-white/10 pb-4">
                                                <Modal.Heading className="text-xl font-bold text-white">Share The Post</Modal.Heading>
                                            </Modal.Header>
                                            <Modal.Body>
                                                <textarea placeholder="on Your Share Post" ref={TextInputShare} className="textarea textarea-bordered min-h-14 w-full resize-none rounded-xl border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20" />
                                                <div className="border border-gray-400 rounded-3xl p-4 mt-6">
                                                    <div className="header flex gap-5 items-center">
                                                        <div className="forimg overflow-hidden">
                                                            <img className="rounded-full w-12 h-12 " src={post.user.photo} alt={post.user.name} />
                                                        </div>
                                                        <div className="foruser text-start">
                                                            <h3 className="text-[14px] font-bold text-white mb-1">{post.user.name}</h3>
                                                            <div className="flex gap-1 items-center">
                                                                <p className="text-[12px] text-gray-400">{post.user.username}</p>
                                                                <p className="text-[14px] text-gray-400">•</p>
                                                                <span className="text-[10px] text-gray-400">{dayjs(post.createdAt).fromNow()}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {post.body &&
                                                        <div className="card-body px-8 pt-6 pb-0">
                                                            <h2 className="card-title text-white">{post.body}</h2>
                                                        </div>
                                                    }
                                                    {post.image && <figure className="w-full pt-6">
                                                        <img
                                                            className="w-full"
                                                            src={post.image}
                                                            alt={post.body} />
                                                    </figure>}
                                                </div>
                                            </Modal.Body>

                                            <Modal.Footer className="mt-5 flex items-center justify-between">
                                                <Button onClick={() => setIsOpenShare(false)} className="w-[48%] text-black rounded-xl border-0 bg-white/50 px-5 font-semibold hover:text-red-500" slot="close">
                                                    Cancele
                                                </Button>
                                                <Button onClick={() => Sharing()} className="w-[48%] rounded-xl border-0 bg-blue-500 px-5 font-semibold text-white hover:bg-blue-400" slot="close">
                                                    Share Post
                                                </Button>
                                            </Modal.Footer>
                                        </Modal.Dialog>
                                    </Modal.Container>
                                </Modal.Backdrop>
                            </Modal>
                        </div>
                    </div>


                    <div className="">
                        {post.topComment ?
                            <h3 className="px-6 text-gray-400 font-bold text-[18px] text-start pb-4">
                                {details ? "Top Comment" : "Comments"}
                            </h3>
                            :
                            ""
                        }
                        {
                            inDetails && LoadingComments && <Loading />
                        }
                        {
                            inDetails && IsCommentsError && <p className="text-red-500">{commentError?.message}</p>
                        }

                        {post.topComment && <>
                            {details ?
                                (<SingleComment comment={post.topComment} />)
                                :
                                (comments?.map((comment) => <SingleComment comment={comment} key={comment._id} />))
                            }</>
                        }

                        {inDetails && <CommentCreation postID={post.id} />}
                        {/* <p className="text-blue-400 p-0 m-0 pt-2 cursor-pointer text-start hover:text-blue-600 transition-all duration-100">
                            All Comments
                        </p> */}
                    </div>

                </div >
            </div>
        </>
    )
}