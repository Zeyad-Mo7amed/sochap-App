import { Link } from "react-router-dom";

import PostsComponents from "../../components/Shared/Posts/PostsComponents";
import axios from "axios";
import { useContext, useState } from "react";
import { tokenContext } from "../../Context/TokenContext/TokenContext";
import Looder from "../../components/Shared/Looder/Looder";
import { BaseUrl } from "../../env/env.envieronment";
import { useQuery } from "@tanstack/react-query";
import CreatePosts from "../../components/Shared/CreatePosts/CreatePosts";
export default function Home() {
  let { userToken , userData} = useContext(tokenContext);
  const [activeTab, setActiveTab] = useState("feed");
  const tabStyle = (tab) =>
    `flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition ${
      activeTab === tab
        ? "bg-[#e7f3ff] text-[#1877f2]"
        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
    }`;

  async function getAllPosts() {
    let { data } = await axios.get(`${BaseUrl}/posts?limit=50`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
    
    return data;
  }

  async function getMyPosts() {
    let { data } = await axios.get(`${BaseUrl}/posts?user=${userData?._id}`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });

    return data;
  }

  let { data: feedPosts, isLoading: feedLoading } = useQuery({
  queryFn: getAllPosts,
  queryKey: ["allPost"],
  enabled: activeTab === "feed"
});

  let { data: myPosts, isLoading: myPostsLoading } = useQuery({
    queryFn: getMyPosts,
    queryKey: ["myPosts"],
    enabled: activeTab === "myposts",
  });

  const postsData = activeTab === "feed" ? feedPosts : activeTab === "myposts" ? myPosts : null;
  const isLoading =
    activeTab === "feed"
      ? feedLoading
      : activeTab === "myposts"
        ? myPostsLoading
        : false;

  
  
  if(isLoading) {
    return <Looder/>
  }

  return (
    <>
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <main className="min-w-0">
          <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
            <aside className="hidden h-fit space-y-3 xl:sticky xl:top-[84px] xl:block">
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                <button
                  onClick={() => setActiveTab("feed")}
                  className={tabStyle("feed")}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M15 18h-5" />
                    <path d="M18 14h-8" />
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
                    <rect width={8} height={4} x={10} y={6} rx={1} />
                  </svg>
                  Feed
                </button>

                <button
                  onClick={() => setActiveTab("myposts")}
                  className={tabStyle("myposts")}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                  </svg>
                  My Posts
                </button>

                <button
                  onClick={() => setActiveTab("community")}
                  className={tabStyle("community")}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
                    <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
                    <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
                    <circle cx={12} cy={12} r={10} />
                  </svg>
                  Community
                </button>

                <button
                  onClick={() => setActiveTab("saved")}
                  className={tabStyle("saved")}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                  </svg>
                  Saved
                </button>
              </div>
            </aside>
            <section className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm xl:hidden">
                <div className="relative z-50 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setActiveTab("feed")}
                    className={tabStyle("feed")}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path d="M15 18h-5" />
                      <path d="M18 14h-8" />
                      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
                      <rect width={8} height={4} x={10} y={6} rx={1} />
                    </svg>
                    Feed
                  </button>

                  <button
                    onClick={() => setActiveTab("myposts")}
                    className={tabStyle("myposts")}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                    </svg>
                    My Posts
                  </button>

                  <button
                    onClick={() => setActiveTab("community")}
                    className={tabStyle("community")}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
                      <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
                      <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
                      <circle cx={12} cy={12} r={10} />
                    </svg>
                    Community
                  </button>

                  <button
                    onClick={() => setActiveTab("saved")}
                    className={tabStyle("saved")}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                    </svg>
                    Saved
                  </button>
                </div>
              </div>
              <div className="space-y-3 xl:hidden">
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={17}
                      height={17}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-users text-[#1877f2]"
                      aria-hidden="true"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <circle cx={9} cy={7} r={4} />
                    </svg>
                    Suggested Friends
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                      5
                    </span>
                    <span className="text-xs font-bold text-[#1877f2]">
                      Show
                    </span>
                  </span>
                </button>
              </div>
              <CreatePosts/>
              <div className="space-y-4">
                {isLoading ? (
                  <Looder />
                ) : postsData?.data.posts?.length > 0 ? (
                  postsData?.data.posts.map((post) => (
                    <PostsComponents key={post.id} post={post} />
                  ))
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
                    No posts yet. Be the first one to publish.
                  </div>
                )}
                {postsData?.data.posts?.length > 0 && (
                  <div className="flex min-h-10 items-center justify-center">
                    <span className="text-xs font-semibold text-slate-400">
                      You reached the end
                    </span>
                  </div>
                )}
              </div>
            </section>

            <aside className="hidden h-fit xl:sticky xl:top-[84px] xl:block">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={18}
                      height={18}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-users text-[#1877f2]"
                      aria-hidden="true"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <circle cx={9} cy={7} r={4} />
                    </svg>
                    <h3 className="text-base font-extrabold text-slate-900">
                      Suggested Friends
                    </h3>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                    5
                  </span>
                </div>
                <div className="mb-3">
                  <label className="relative block">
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
                      className="lucide lucide-search pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    >
                      <path d="m21 21-4.34-4.34" />
                      <circle cx={11} cy={11} r={8} />
                    </svg>
                    <input
                      placeholder="Search friends..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-[#1877f2] focus:bg-white"
                      defaultValue
                      fdprocessedid="8qpqdn"
                    />
                  </label>
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                        fdprocessedid="8em6uc"
                      >
                        <img
                          alt="Ahmed Bahnasy"
                          className="h-10 w-10 rounded-full object-cover"
                          src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771018057253-2285ec56-8e3c-4ea3-9ee4-c235037ffffe-Screenshot-2026-02-13-at-11.27.15---PM.png"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                            Ahmed Bahnasy
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            @bahnasy20222
                          </p>
                        </div>
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
                        fdprocessedid="lc0dd"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-user-plus"
                          aria-hidden="true"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx={9} cy={7} r={4} />
                          <line x1={19} x2={19} y1={8} y2={14} />
                          <line x1={22} x2={16} y1={11} y2={11} />
                        </svg>
                        Follow
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5">
                        59 followers
                      </span>
                      <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
                        1 mutual
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                        fdprocessedid="o5ficr"
                      >
                        <img
                          alt="Ahmed Abd Al-Muti"
                          className="h-10 w-10 rounded-full object-cover"
                          src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771038591307-b70f2a83-d052-400d-a8ea-5c601b51e262-WhatsApp-Image-2026-01-21-at-05.00.10.jpeg"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                            Ahmed Abd Al-Muti
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            @ahmedmutti
                          </p>
                        </div>
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
                        fdprocessedid="mbb7s5"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-user-plus"
                          aria-hidden="true"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx={9} cy={7} r={4} />
                          <line x1={19} x2={19} y1={8} y2={14} />
                          <line x1={22} x2={16} y1={11} y2={11} />
                        </svg>
                        Follow
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5">
                        37 followers
                      </span>
                      <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
                        1 mutual
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                        fdprocessedid="zu5vi7"
                      >
                        <img
                          alt="Ahmed Bahnasy"
                          className="h-10 w-10 rounded-full object-cover"
                          src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                            Ahmed Bahnasy
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            @bahnasy20222w2
                          </p>
                        </div>
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
                        fdprocessedid="0vltgc"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-user-plus"
                          aria-hidden="true"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx={9} cy={7} r={4} />
                          <line x1={19} x2={19} y1={8} y2={14} />
                          <line x1={22} x2={16} y1={11} y2={11} />
                        </svg>
                        Follow
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5">
                        23 followers
                      </span>
                      <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
                        1 mutual
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                        fdprocessedid="4i611k"
                      >
                        <img
                          alt="Ahmed Abd Al-Muti"
                          className="h-10 w-10 rounded-full object-cover"
                          src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771071361223-3cf47f81-53bb-47d2-baae-783be7cc51e1-IMG-20251121-WA0041.webp"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                            Ahmed Abd Al-Muti
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            @ahmedmut3ti
                          </p>
                        </div>
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
                        fdprocessedid="cr11y"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-user-plus"
                          aria-hidden="true"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx={9} cy={7} r={4} />
                          <line x1={19} x2={19} y1={8} y2={14} />
                          <line x1={22} x2={16} y1={11} y2={11} />
                        </svg>
                        Follow
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5">
                        20 followers
                      </span>
                      <span className="rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
                        1 mutual
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 text-left transition hover:bg-slate-50"
                        fdprocessedid="7i78qo"
                      >
                        <img
                          alt="Zeinab"
                          className="h-10 w-10 rounded-full object-cover"
                          src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/1771069205269-2b08eb7a-0425-40be-9805-d34ef66c3cd2-IMG_9522.webp"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                            Zeinab
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            @zeinab
                          </p>
                        </div>
                      </button>
                      <button
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-60 bg-[#e7f3ff] text-[#1877f2] hover:bg-[#d8ebff]"
                        fdprocessedid="lcs7i"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-user-plus"
                          aria-hidden="true"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx={9} cy={7} r={4} />
                          <line x1={19} x2={19} y1={8} y2={14} />
                          <line x1={22} x2={16} y1={11} y2={11} />
                        </svg>
                        Follow
                      </button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5">
                        13 followers
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                  fdprocessedid="83tg4"
                >
                  View more
                </button>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </>
  );
}
