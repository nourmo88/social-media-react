
export default function Error({error}:{error:any}) {
    return (
        <>
            <div className="mx-auto my-20 w-[60%] rounded-3xl bg-red-600 p-6 text-center">
                <h2 className="text-[30px] font-bold text-white">{error}</h2>
            </div>
        </>
    )
}
