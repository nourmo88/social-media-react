import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import axiosInstance from "../../Axios/Axiosinstance";
import CardPost from "../CardPost/CardPost";
import Loading from "../Loading/Loading";
import Error from "../Error/Error";


export default function PostDetails() {


    ///////////////////////////////////////////////////////
    // Get all comments

    const { id } = useParams();
    //console.log(id)
    const postDetails = () => {
        return axiosInstance.get(`/posts/${id}`);
    }
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["Details", id],
        queryFn: postDetails,
        select: (data) => data?.data?.data?.post
    })

    const AllComments = () => {
        return axiosInstance.get(`/posts/${id}/comments?page=1&limit=10`);
    }

    const { data: comments, isLoading: LoadingComments, isError: IsCommentsError, error: commentError } = useQuery({
        queryKey: ["Allcomments", id],
        queryFn: AllComments,
        select: (data) => data?.data?.data?.comments
    })



    if (isLoading) {
        return <Loading />;
    }

    if (isError) {
        return (
            <Error error={error.message} />
        );
    }

    const inDetails: boolean = true

    return (
        <>
            <CardPost inDetails={inDetails} comments={comments} post={data} key={data._id} LoadingComments={LoadingComments} IsCommentsError={IsCommentsError} commentError={commentError}  />
        </>
    )
}
