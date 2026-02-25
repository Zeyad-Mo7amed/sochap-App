import React, { useContext, useState } from 'react'
import { tokenContext } from '../../../Context/TokenContext/TokenContext';
import axios from 'axios';
import { BaseUrl } from '../../../env/env.envieronment';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export default function DropDown({ postId, postUserId, onEdit }) {
  const [showMenu, setShowMenu] = useState(false);
  let { userToken, userData } = useContext(tokenContext);

  async function deleteUserPost() {
    let { data } = await axios.delete(`${BaseUrl}/posts/${postId}`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
    return data;
  }
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: deleteUserPost,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({
        queryKey: ["myPosts"],
      });
      queryClient.invalidateQueries({
        queryKey: ["allPost"],
      });
      queryClient.invalidateQueries({
        queryKey: ["singlePost"],
      });
      if (onDelete) onDelete();
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Delete failed");
    },
  });
  return (
    <>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
      >
        ...
      </button>

      {showMenu && (
        <div className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
          <button className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={15}
              height={15}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-bookmark"
              aria-hidden="true"
            >
              <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
            </svg>
            Save post
          </button>
          {userData._id === postUserId ? (
            <>
              <button
                onClick={onEdit}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={15}
                  height={15}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-pencil"
                  aria-hidden="true"
                >
                  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                  <path d="m15 5 4 4" />
                </svg>
                Edit post
              </button>

              <button
                onClick={() => deleteMutation.mutate()}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={15}
                  height={15}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-trash2 lucide-trash-2"
                  aria-hidden="true"
                >
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                  <path d="M3 6h18" />
                  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                Delete post
              </button>
            </>
          ) : (
            ""
          )}
        </div>
      )}
    </>
  );
}
