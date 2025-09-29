import React, { useState } from "react";
import Rabbit from "../assets/Rabbit.png";
import YummyProfile from "../assets/YummyProfile.jpg";
import { Bookmark, Ellipsis, Heart, MessageCircle, Send } from "lucide-react";
import EllipsisModal from "./EllipsisModal";
import { useNavigate } from "react-router-dom";

const HomeMiddle = () => {
  const [like, setLike] = useState(false);
  const [store, setStore] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const heartButtonHandler = () => {
    setLike((prev) => !prev);
  };

  const bookmarkButtonHandler = () => {
    setStore((prev) => !prev);
  };

  return (
    <div className="flex justify-center pt-10 h-screen">
      {/* 컨텐츠 전체를 세로로 쌓기 */}
      <div className="flex flex-col items-center gap-10">
        {/* 스토리 영역 */}
        <div className="flex flex-row gap-6">
          <div className="w-[100px] h-[100px] bg-gray-300 rounded-full flex items-center justify-center">
            스토리1
          </div>
          <div className="w-[100px] h-[100px] bg-gray-300 rounded-full flex items-center justify-center">
            스토리2
          </div>
          <div className="w-[100px] h-[100px] bg-gray-300 rounded-full flex items-center justify-center">
            스토리3
          </div>
          <div className="w-[100px] h-[100px] bg-gray-300 rounded-full flex items-center justify-center">
            스토리4
          </div>
          <div className="w-[100px] h-[100px] bg-gray-300 rounded-full flex items-center justify-center">
            스토리5
          </div>
          <div className="w-[100px] h-[100px] bg-gray-300 rounded-full flex items-center justify-center">
            스토리6
          </div>
        </div>

        {/* 게시글 영역 */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-row items-center gap-2">
            <img
              src={YummyProfile}
              alt="프로필 사진"
              className="w-[32px] h-[32px] rounded-full"
            />
            <div className="flex flex-row  gap-3">
              <p className="font-semibold">yummnmm2</p>
              <p className="text-gray-400"> • 4시간</p>
            </div>
            <button onClick={() => setIsOpen(true)} className="flex ml-auto">
              <Ellipsis />
            </button>
          </div>
          <img
            src={Rabbit}
            alt="토끼"
            className="w-[468px] h-[622px] object-cover"
          />
          {like && (
            <div className="flex flex-row -m-2">
              <p className="text-red-400">yummnmm2</p>님이 좋아요를 눌렀습니다
            </div>
          )}

          {/* 코멘트 칸 */}
          <div className="flex flex-row gap-5 -mt-2">
            <button onClick={heartButtonHandler}>
              <Heart
                fill={like ? "red" : "none"}
                stroke={like ? "red" : "black"}
                className="w-[30px] h-[30px] object-cover "
              />
            </button>
            <MessageCircle className="w-[30px] h-[30px] object-cover " />
            <Send className="w-[30px] h-[30px] object-cover " />
            <button className="flex ml-auto" onClick={bookmarkButtonHandler}>
              <Bookmark
                className="w-[30px] h-[30px] object-cover "
                fill={store ? "black" : "none"}
              />
            </button>
          </div>
        </div>
      </div>

      {/* EllipsisModal 조건부 렌더링 */}
      {isOpen && <EllipsisModal onClose={() => setIsOpen(false)} />}
    </div>
  );
};

export default HomeMiddle;
