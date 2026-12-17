
import { BeatLoader } from "react-spinners";

export default function Loading() {
    return (
        <>
        <div className="relative top-0 inset-0 flex justify-center items-center min-h-screen">
            <BeatLoader color="#ffffff" />
            </div>
        </>
    )
}
