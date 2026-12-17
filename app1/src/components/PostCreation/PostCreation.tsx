
import { Button, Modal } from "@heroui/react";
import { useContext, useRef, useState } from "react";
import { IoMdImage } from "react-icons/io";
import { IoMdCloseCircleOutline } from "react-icons/io";
import axiosInstance from "../../Axios/Axiosinstance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { UserDataContext } from "../../Context/UserDataContext";

export default function PostCreation() {

  const [isOpen, setIsOpen] = useState(false);
  const [isUploadImg, setIsUploadImg] = useState<string | null>(null);
  const TextInput = useRef<HTMLTextAreaElement>(null);
  const ImgInput = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const { userImage } = useContext(UserDataContext);


  function MakePost() {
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

    if (textPost) {
      formData.append("body", textPost);
    }
    if (imagePost) {
      formData.append("image", imagePost);
    }
    return formData;
  }

  const createPost = () => {
    return axiosInstance.post(`/posts`, MakePost())
  }

  //data
  const { mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // console.log(data);
      // console.log("Post created successfully");
      queryClient.invalidateQueries({ queryKey: ["posts"] })
      setIsUploadImg(null)
      toast.success("Post created successfully", { position: "top-right", autoClose: 1000, closeOnClick: true })
    },
    onError: (error) => {
      console.log(error);
      setIsUploadImg(null);
      toast.error("Failed to create post", { position: "top-right", autoClose: 1000, closeOnClick: true })
    }
  })

  const HandleImagePreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const img = e.target.files?.[0]
    if (!img) {
      return
    }
    const path = URL.createObjectURL(img);
    setIsUploadImg(path)
  }

  return (
    <>
      <div className="relative flex items-center justify-between mx-auto p-6 pb-0 w-full max-w-4xl sm:w-[70%] md:w-[60%]">
        <div className="avatar">
          <div className="size-12 rounded-full">
            <img alt="my profile photo" src={userImage} />
          </div>
        </div>
        <input onClick={() => setIsOpen(true)} readOnly type="text" placeholder="What's on your mind?" className="input input-bordered text-start cursor-pointer w-full max-w-2xl p-6 rounded-4xl border border-white/10 bg-white/[0.035] shadow-[0_30px_80px_rgba(0,0,0,.28)] text-gray-500 text-[18px] focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50" />
      </div>

      <Modal isOpen={isOpen} onOpenChange={() => setIsOpen(false)}>
        <Modal.Backdrop className="bg-black/70 backdrop-blur-sm">
          <Modal.Container>
            <Modal.Dialog className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-[#111827]/95 p-6 text-white shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur-xl">
              <Modal.CloseTrigger />
              <Modal.Header className="mb-5 border-b border-white/10 pb-4">
                <Modal.Heading className="text-xl font-bold text-white">Create Post</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <textarea placeholder="What's on your mind?" ref={TextInput} className="textarea textarea-bordered min-h-14 w-full resize-none rounded-xl border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/20" />
                {isUploadImg &&
                  <>
                    <div className="relative py-4">
                      <IoMdCloseCircleOutline onClick={() => setIsUploadImg(null)} className="absolute cursor-pointer top-6 text-[30px] right-3" />
                      <img
                        alt="post photo"
                        className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none"
                        loading="lazy"
                        src={isUploadImg}
                      />
                    </div>
                  </>
                }
              </Modal.Body>
              <Modal.Footer className="mt-5 flex items-center justify-between">
                <label htmlFor="test" className="cursor-pointer ">
                  <IoMdImage className="text-[30px]" />
                  <input onChange={HandleImagePreview} ref={ImgInput} hidden type="file" id="test" />
                </label>
                <Button onClick={() => mutate()} className="w-[50%] rounded-xl border-0 bg-blue-500 px-5 font-semibold text-white hover:bg-blue-400" slot="close">
                  Create
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  )
}
