import dayjs from "dayjs";
import type { TopComment } from "../../types/post.Type";

export default function SingleComment({ comment }: { comment: TopComment }) {
    return (
        <>
            <div className="comment header flex gap-2 items-start py-2 px-6">
                <div className="forimg overflow-hidden mt-2">
                    <img className="rounded-full size-9" src={comment.commentCreator?.photo} alt={comment.commentCreator?.name} />
                </div>
                <div className="p-4 bg-gray-500/10 rounded-3xl min-w-[30%]">
                    <div className="">
                        <div className="foruser text-start">
                            <div className="flex gap-1 items-center pb-1">
                                <h3 className="text-[12px] font-bold text-white">{comment.commentCreator?.name}</h3>
                                <p className=" text-gray-400">•</p>
                                <span className="text-[10px] text-gray-400">{dayjs(comment.createdAt).fromNow()}</span>
                            </div>
                        </div>
                    </div>
                    <div className="forcontent text-white text-[18px] text-start">
                        <p className="w-fit">{comment.content}</p>
                    </div>
                    {comment.image &&
                        <div className="forimg overflow-hidden py-2">
                            <img className="rounded-2xl h-30 w-full" src={comment.image} alt={comment.content} />
                        </div>
                    }
                </div>
            </div>
        </>
    )
}
