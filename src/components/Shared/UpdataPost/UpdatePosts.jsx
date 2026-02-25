import axios from 'axios';
import React, { useContext } from 'react'
import { BaseUrl } from '../../../env/env.envieronment';
import { tokenContext } from '../../../Context/TokenContext/TokenContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export default function UpdatePosts({post,updatedBody,setUpdatedBody,setIsEditing,isButtonOnly,}) {
  console.log("update", post);

  let { userToken, userData } = useContext(tokenContext);
  async function updateUserPost({ postId, formData }) {
    let { data } = await axios.put(`${BaseUrl}/posts/${postId}`, formData, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
    return data;
  }

  if (isButtonOnly) {
    return (
      <button
        
        className="text-blue-500 text-sm mt-2"
      >
        Update
      </button>
    );
  }

  let queryClient = useQueryClient();

  let { mutate: updatePost, isPending: isUpdating } = useMutation({
    mutationFn: updateUserPost,
    onSuccess: (data) => {
      toast.success(data.message);

      queryClient.invalidateQueries({
        queryKey: ["allPost"],
      });

      queryClient.invalidateQueries({
        queryKey: ["myPosts"],
      });
    },
    onError: () => {
      toast.error("The post was not updated");
    },
  });
  return (
    <>
      <div className="mt-3">
        <textarea
          maxLength={5000}
          className="min-h-[110px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:ring-2"
          defaultValue={"          zzz\n        "}
        />
        <div className="mt-2 flex items-center justify-end gap-2">
          <button className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100">
            Cancel
          </button>
          <button className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60">
            Save
          </button>
        </div>
      </div>
    </>
  );
}

