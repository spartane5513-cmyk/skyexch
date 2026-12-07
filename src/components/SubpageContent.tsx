"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { SitePageData } from "@/data/pagesData";
import { ALL_BLOG_POSTS, FullBlogPost } from "@/data/blogPostsData";
import { buildLoginWhatsAppMessage, openWhatsApp } from "@/utils/whatsapp";

function renderMarkdownBlocks(content: string) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul
        key={`${keyPrefix}-ul`}
        className="list-disc pl-[22px] space-y-[6px] text-[#dddddd] text-[14px] leading-[1.7] my-[10px]"
      >
        {listBuffer.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`b-${idx}`);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      listBuffer.push(line.slice(2).trim());
      return;
    }

    flushList(`b-${idx}`);

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${idx}`}
          className="text-[17px] sm:text-[18px] font-bold text-[#ffc107] mt-[18px] mb-[6px]"
        >
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${idx}`}
          className="text-[20px] sm:text-[23px] font-bold text-white mt-[24px] mb-[10px] border-b border-[#262626] pb-[6px]"
        >
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("# ")) {
      blocks.push(
        <h1
          key={`h1-${idx}`}
          className="text-[24px] sm:text-[30px] font-bold text-white mb-[14px]"
        >
          {line.slice(2)}
        </h1>
      );
    } else if (/^Get Skyexch ID/i.test(line) || /^Download/i.test(line)) {
      blocks.push(
        <div key={`cta-${idx}`} className="my-[14px]">
          <button
            type="button"
            onClick={() => openWhatsApp("Hello, I want to get my Skyexch ID.")}
            className="bg-[#ffc107] hover:bg-[#f1b800] text-black font-bold text-[14px] px-[22px] py-[10px] rounded-[5px] cursor-pointer border-0"
          >
            {line}
          </button>
        </div>
      );
    } else {
      blocks.push(
        <p
          key={`p-${idx}`}
          className="text-[14px] text-[#dddddd] leading-[1.7] mb-[10px]"
        >
          {line}
        </p>
      );
    }
  });

  flushList("end");
  return blocks;
}

const POSTS_PER_PAGE = 12;

export default function SubpageContent({
  page,
  blogPost,
}: {
  page?: SitePageData;
  blogPost?: FullBlogPost;
}) {
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");

  const [regName, setRegName] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regUser, setRegUser] = useState("");
  const [regPass, setRegPass] = useState("");

  const [blogSearch, setBlogSearch] = useState("");
  const [blogPage, setBlogPage] = useState(1);

  const activeItem = page || blogPost;
  const isLoginPage = page?.slug === "skyexchange-login";
  const isRegisterPage = page?.slug === "skyexchange-register";
  const isBlogIndex = page?.slug === "blog";

  const filteredPosts = useMemo(() => {
    const q = blogSearch.trim().toLowerCase();
    if (!q) return ALL_BLOG_POSTS;
    return ALL_BLOG_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q)
    );
  }, [blogSearch]);

  const totalBlogPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  );
  const safePage = Math.min(blogPage, totalBlogPages);
  const visiblePosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  if (!activeItem) return null;

  return (
    <div className="w-full max-w-[1140px] mx-auto px-[12px] sm:px-[20px] py-[28px]">
      {/* Breadcrumb */}
      <div className="text-[12px] text-[#aaaaaa] mb-[16px] flex flex-wrap items-center gap-[6px]">
        <Link href="/" className="text-[#ffc107] hover:underline">
          Home
        </Link>
        {blogPost && (
          <>
            <span>/</span>
            <Link href="/blog" className="text-[#ffc107] hover:underline">
              Blog
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-white">{activeItem.title}</span>
      </div>

      {/* Login Form Card on /skyexchange-login */}
      {isLoginPage && (
        <div className="max-w-[460px] mx-auto bg-[#111111] border border-[#2b2b2b] rounded-[8px] p-[24px] mb-[28px]">
          <h1 className="text-[22px] font-bold text-[#ffc107] mb-[16px] text-center">
            Sky Exchange Login
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              openWhatsApp(
                buildLoginWhatsAppMessage({
                  username: loginUser,
                  password: loginPass,
                  validationCode: "2452",
                })
              );
            }}
            className="space-y-[12px]"
          >
            <div>
              <label className="block text-[12px] text-[#cccccc] mb-[4px]">
                Username
              </label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Enter your Username"
                className="w-full h-[38px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#cccccc] mb-[4px]">
                Password
              </label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter your Password"
                className="w-full h-[38px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[14px] outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full h-[40px] rounded-[4px] bg-[#c62828] hover:bg-[#b71c1c] text-white font-bold text-[14px] cursor-pointer border-0"
            >
              Login via WhatsApp
            </button>
          </form>
        </div>
      )}

      {/* Register Form Card on /skyexchange-register */}
      {isRegisterPage && (
        <div className="max-w-[480px] mx-auto bg-[#111111] border border-[#2b2b2b] rounded-[8px] p-[24px] mb-[28px]">
          <h1 className="text-[22px] font-bold text-[#ffc107] mb-[16px] text-center">
            Sky Exchange Register
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const msg = `SkyExchange Registration Request:\nName: ${
                regName || "(not entered)"
              }\nMobile: ${regMobile || "(not entered)"}\nPreferred Username: ${
                regUser || "(not entered)"
              }\nPassword: ${regPass || "(not entered)"}`;
              openWhatsApp(msg);
            }}
            className="space-y-[12px]"
          >
            <div>
              <label className="block text-[12px] text-[#cccccc] mb-[4px]">
                Full Name
              </label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Enter Full Name"
                className="w-full h-[38px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#cccccc] mb-[4px]">
                Mobile / WhatsApp Number
              </label>
              <input
                type="tel"
                value={regMobile}
                onChange={(e) => setRegMobile(e.target.value)}
                placeholder="Enter Mobile Number"
                className="w-full h-[38px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#cccccc] mb-[4px]">
                Preferred Username
              </label>
              <input
                type="text"
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
                placeholder="Choose Username"
                className="w-full h-[38px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[14px] outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] text-[#cccccc] mb-[4px]">
                Password
              </label>
              <input
                type="password"
                value={regPass}
                onChange={(e) => setRegPass(e.target.value)}
                placeholder="Choose Password"
                className="w-full h-[38px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[14px] outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full h-[40px] rounded-[4px] bg-[#ffc107] hover:bg-[#f1b800] text-black font-bold text-[14px] cursor-pointer border-0"
            >
              Register Now via WhatsApp
            </button>
          </form>
        </div>
      )}

      {/* All 101 Blog Posts on /blog */}
      {isBlogIndex && (
        <div className="mb-[32px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] mb-[18px]">
            <div>
              <h1 className="text-[26px] sm:text-[32px] font-bold text-white m-0">
                Sky Exchange Blog
              </h1>
              <p className="text-[13px] text-[#aaaaaa] mt-[4px] mb-0">
                Showing {filteredPosts.length} articles
              </p>
            </div>
            <input
              type="text"
              value={blogSearch}
              onChange={(e) => {
                setBlogSearch(e.target.value);
                setBlogPage(1);
              }}
              placeholder="Search blog posts..."
              aria-label="Search blog posts"
              className="w-full sm:w-[260px] h-[36px] px-[12px] rounded-[4px] bg-white text-[#1e1e1e] text-[13px] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
            {visiblePosts.map((post) => (
              <article
                key={post.slug}
                className="bg-[#111111] border border-[#262626] rounded-[6px] p-[18px] flex flex-col"
              >
                <div className="text-[11px] text-[#ffc107] mb-[6px]">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <h2 className="text-[16px] font-bold text-white mb-[8px]">
                  <Link
                    href={`/${post.slug}`}
                    className="text-white hover:text-[#ffc107] no-underline"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-[13px] text-[#cccccc] flex-1 mb-[12px] leading-[1.6]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/${post.slug}`}
                  className="text-[#ffc107] font-bold text-[13px] hover:underline no-underline"
                >
                  Read More »
                </Link>
              </article>
            ))}
          </div>

          {totalBlogPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-[8px] mt-[24px]">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setBlogPage((p) => Math.max(1, p - 1))}
                className="px-[12px] py-[6px] rounded bg-[#181818] border border-[#333333] text-white text-[12px] disabled:opacity-40 cursor-pointer"
              >
                Prev
              </button>
              <span className="text-[13px] text-[#cccccc] px-[8px]">
                Page {safePage} of {totalBlogPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalBlogPages}
                onClick={() =>
                  setBlogPage((p) => Math.min(totalBlogPages, p + 1))
                }
                className="px-[12px] py-[6px] rounded bg-[#181818] border border-[#333333] text-white text-[12px] disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Page / Blog Article Content */}
      <article className="bg-[#111111] border border-[#262626] rounded-[8px] p-[20px] sm:p-[28px]">
        {blogPost && (
          <div className="text-[12px] text-[#ffc107] mb-[6px]">
            Published{" "}
            {new Date(blogPost.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        )}

        {!isLoginPage &&
          !isRegisterPage &&
          !isBlogIndex &&
          !activeItem.content.trim().startsWith("# ") && (
            <h1 className="text-[24px] sm:text-[30px] font-bold text-white mb-[14px]">
              {activeItem.title}
            </h1>
          )}

        <div>{renderMarkdownBlocks(activeItem.content)}</div>

        <div className="mt-[24px] pt-[18px] border-t border-[#262626] flex flex-wrap items-center justify-between gap-[12px]">
          {blogPost ? (
            <Link
              href="/blog"
              className="text-[13px] text-[#ffc107] font-bold hover:underline no-underline"
            >
              ← Back to All Blogs
            </Link>
          ) : (
            <span className="text-[13px] text-[#cccccc]">
              Need instant help or a new Sky Exchange ID?
            </span>
          )}
          <button
            type="button"
            onClick={() => openWhatsApp("Hello, I want to get my Skyexch ID.")}
            className="bg-[#ffc107] hover:bg-[#f1b800] text-black font-bold text-[14px] px-[22px] py-[10px] rounded-[5px] cursor-pointer border-0"
          >
            Get Skyexch ID
          </button>
        </div>
      </article>
    </div>
  );
}
