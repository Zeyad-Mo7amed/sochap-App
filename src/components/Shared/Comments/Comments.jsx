import React, { useContext, useState } from "react";
import { tokenContext } from "../../../Context/TokenContext/TokenContext";
import axios from "axios";
import { BaseUrl } from "../../../env/env.envieronment";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Looder from "../Looder/Looder";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function Comments({ postId }) {
  let { userToken, userData } = useContext(tokenContext);
  let [selctedImg, setSelctedImg] = useState(null);
  const [openMenueId, setOpenMenueId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [selectedImg, setSelectedImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const { data, isLoading } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const { data } = await axios.get(
        `${BaseUrl}/posts/${postId}/comments?page=1&limit=10`,
        { headers: { Authorization: `Bearer ${userToken}` } },
      );
      console.log(data.data.comments);

      return data.data.comments;
    },
  });

  let { register, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      content: "",
    },
  });

  function createComment(formData) {
    console.log(formData);
    const form = new FormData();
    form.append("content", formData.content);
    if (selctedImg) {
      form.append("image", selctedImg);
    }
    mutate(form);
  }

  async function sendCreateComment(formData) {
    let { data } = await axios.post(
      `${BaseUrl}/posts/${postId}/comments`,
      formData,
      {
        headers: { Authorization: `Bearer ${userToken}` },
      },
    );
    console.log("comments", data);
    return data;
  }
  let queryClient = useQueryClient();
  let { mutate, isPending } = useMutation({
    mutationFn: sendCreateComment,
    onSuccess: (data) => {
      toast.success(data?.message);
      reset();
      setSelctedImg(null);
      queryClient.invalidateQueries({
        queryKey: ["comments", postId],
      });
    },
    onError: (data) => {
      toast.error(data?.message);
    },
  });

  function getImgFile(e) {
    const file = e.target.files[0];
    if (file) {
      setSelectedImg(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function deleteComment(commentId) {
    return await axios.delete(
      `${BaseUrl}/posts/${postId}/comments/${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      },
    );
  }

  const { mutate: deleteMutate, isPending: isDeletePending } = useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      toast.success("Comment deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["comments", postId],
      });
    },
    onError: () => {
      toast.error("Failed to delete comment");
    },
  });

  async function updateComment({ commentId, formData }) {
    return await axios.put(
      `${BaseUrl}/posts/${postId}/comments/${commentId}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      },
    );
  }

  let { mutate: updateMutate, isPending: isUpdatePending } = useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      toast.success("Comment updated successfully");
      queryClient.invalidateQueries({
        queryKey: ["comments", postId],
      });
    },
    onError: () => {
      toast.error("Failed to update comment");
    },
  });

  function handleUpdate(commentId, content, imageFile) {
    const form = new FormData();
    form.append("content", content);

    if (imageFile) {
      form.append("image", imageFile);
    }

    updateMutate({ commentId, formData: form });
  }

  return (
    <>
      <div className="border-t border-slate-200 bg-[#f7f8fa] px-4 py-4">
        {isLoading ? (
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-4 text-center text-sm text-slate-500">
            Loading comments...
          </div>
        ) : data?.length === 0 ? (
          <div className="space-y-2">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center">
              <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#1877f2]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={22}
                  height={22}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-message-circle"
                  aria-hidden="true"
                >
                  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                </svg>
              </div>
              <p className="text-lg font-extrabold text-slate-800">
                No comments yet
              </p>
              <p className="mt-1 text-sm font-medium text-slate-500">
                Be the first to comment.
              </p>
            </div>
          </div>
        ) : (
          data?.map((comment) => (
            <div
              key={comment._id}
              className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3"
            >
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Top Comment
              </p>

              <div className="flex items-start gap-2">
                <img
                  alt={comment?.commentCreator?.name}
                  className="h-8 w-8 rounded-full object-cover"
                  src={comment?.commentCreator?.photo}
                />

                <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
                  <div className="flex justify-between">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {comment?.commentCreator?.name}
                    </p>

                    {comment?.commentCreator?._id === userData?._id && (
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenueId(
                              openMenueId === comment._id ? null : comment._id,
                            )
                          }
                          className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={16}
                            height={16}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-ellipsis"
                          >
                            <circle cx={12} cy={12} r={1} />
                            <circle cx={19} cy={12} r={1} />
                            <circle cx={5} cy={12} r={1} />
                          </svg>
                        </button>

                        {openMenueId === comment._id && (
                          <div className="absolute right-0 z-20 mt-1 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
                            <button
                              onClick={() => {
                                setEditingId(comment._id);
                                setValue("content", comment.content);
                                setOpenMenueId(null);
                              }}
                              className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => deleteMutate(comment._id)}
                              className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50"
                            >
                              {isDeletePending ? "Deleteing..." : "Delete"}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">
                    {comment?.content}
                  </p>

                  {comment?.image && (
                    <img
                      alt="Top comment"
                      className="mt-2 max-h-44 w-full rounded-lg object-cover"
                      src={comment?.image}
                    />
                  )}
                </div>
              </div>

              <button className="mt-2 text-xs font-bold text-[#1877f2] hover:underline">
                View all comments
              </button>
            </div>
          ))
        )}

        <div className="mt-3">
          <div className="flex items-start gap-2">
            <img
              alt="Clio Morrison"
              className="h-9 w-9 rounded-full object-cover"
              src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
            />
            <div
              className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white"
              data-comment-mention-root="true"
            >
              <textarea
                {...register("content")}
                placeholder="Comment as Clio Morrison..."
                rows={1}
                className="max-h-[140px] min-h-[40px] w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500"
                defaultValue={""}
              />
              <div className="mt-1 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-image"
                      aria-hidden="true"
                    >
                      <rect width={18} height={18} x={3} y={3} rx={2} ry={2} />
                      <circle cx={9} cy={9} r={2} />
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    </svg>
                    <input
                      onChange={getImgFile}
                      accept="image/*"
                      className="hidden"
                      type="file"
                    />
                  </label>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-smile"
                      aria-hidden="true"
                    >
                      <circle cx={12} cy={12} r={10} />
                      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                      <line x1={9} x2="9.01" y1={9} y2={9} />
                      <line x1={15} x2="15.01" y1={9} y2={9} />
                    </svg>
                  </button>
                </div>
                <button
                  onClick={
                    editingId
                      ? handleSubmit((data) => {
                          handleUpdate(editingId, data.content, selctedImg);
                          setEditingId(null);
                          reset();
                        })
                      : handleSubmit(createComment)
                  }
                  className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100"
                >
                  {isPending || isUpdatePending ? (
                    "Sending"
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-send-horizontal"
                      aria-hidden="true"
                    >
                      <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
                      <path d="M6 12h16" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
          {/*get Imge */}
          {preview && (
            <div className="relative mt-2">
              <img
                alt="Comment preview"
                className="max-h-52 w-full rounded-lg object-cover"
                src={preview}
              />
              <button
                type="button"
                onClick={() => {
                  setSelectedImg(null);
                  setPreview(null);
                }}
                className="cursor-pointer absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={14}
                  height={14}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-x"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
