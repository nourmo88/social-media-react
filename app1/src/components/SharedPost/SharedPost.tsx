
import dayjs from "dayjs";
import type { PostType } from "../../types/post.Type";
import relativeTime from "dayjs/plugin/relativeTime"
dayjs.extend(relativeTime)

export default function SharedPost({ post }: { post: PostType }) {
    return (
        <>
            <div className="px-6 mt-4">
                <div className="border border-gray-400 rounded-4xl">
                    <div className="header flex gap-5 items-center pt-6 px-6">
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
                            <h2 className="card-title">{post.body}</h2>
                        </div>
                    }
                    {post.image && <figure className="w-full pt-6">
                        <img
                            className="w-full"
                            src={post.image}
                            alt={post.body} />
                    </figure>}
                </div>
            </div>
        </>
    )
}
