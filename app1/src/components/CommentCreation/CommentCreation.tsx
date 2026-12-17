import { useForm } from "react-hook-form";
import { RiSendInsFill } from "react-icons/ri";
import { RiLinkUnlink } from "react-icons/ri";
import axiosInstance from "../../Axios/Axiosinstance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ImSpinner } from "react-icons/im";

type CommentFormValues = {
    content: string;
    image?: FileList;
};

export default function CommentCreation({ postID }: { postID: string }) {

    const queryClient = useQueryClient();
    const createComment = (formData: FormData) => {
        return axiosInstance.post(`/posts/${postID}/comments`, formData)
    }

    const { isPending, mutate } = useMutation({
        mutationFn: createComment,
        onSuccess: () => {
            console.log("Commented");
            queryClient.invalidateQueries({ queryKey: ["Allcomments"] });
            queryClient.invalidateQueries({ queryKey: ["Details"] })
            reset();
            toast.success("Comment Added successfully", { position: "top-right", autoClose: 1000, closeOnClick: true });
        },
        onError: () => {
            reset()
            toast.error("Failed to post comment. Please try again!!", { position: "top-right", autoClose: 1000, closeOnClick: true })
        }
    })

    const { register, handleSubmit, reset } = useForm<CommentFormValues>({
        defaultValues: {
            content: ""
        }
    });

    const handleCreateComment = (values: CommentFormValues) => {
        const formData = new FormData();
        if (!values.image?.length && !values.content) {
            return
        }
        if (values.content) {
            formData.append("content", values.content);
        }
        if (values.image?.[0]) {
            formData.append("image", values.image[0]);
        }

        mutate(formData);
    }

    return (
        <form onSubmit={handleSubmit(handleCreateComment)}>
            <div className="px-4 pt-5">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] p-1 transition-colors focus-within:border-blue-400/60 focus-within:ring-2 focus-within:ring-blue-400/20">
                    <input
                        {...register("content")}
                        aria-label="Write a comment"
                        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-gray-500"
                        placeholder="Write a comment..."
                        type="text"
                    />
                    <div className="flex items-center space-x-2">
                        <label htmlFor="test" className="cursor-pointer">
                            <RiLinkUnlink className="text-[25px] hover:text-gray-600 transition-all duration-100" />
                            <input {...register("image")} hidden type="file" id="test" />
                        </label>
                        <button
                        disabled={isPending}
                            aria-label="Send comment"
                            className="flex disabled:bg-blue-400 disabled:cursor-not-allowed cursor-pointer size-10 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white transition-colors hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
                            type="submit"
                        >
                            {isPending ? <ImSpinner className="animate-spin" /> : <RiSendInsFill /> }
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}
