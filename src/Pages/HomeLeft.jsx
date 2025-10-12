import React, { useState } from "react";
import LogingHeaderImage from "../assets/LoginHeaderImage.png";
import YummyProfile from "../assets/YummyProfile.jpg";
import {
  Boxes,
  Compass,
  Heart,
  HomeIcon,
  Search,
  Send,
  SquareKanban,
  SquarePlus,
  TextAlignJustify,
  User,
  Youtube,
  YoutubeIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import SearchBox from "./SearchBox";
import TextAlignJustifyModal from "./Modal/TextAlignJustifyModal";
const HomeLeft = ({ className }) => {
  const [searchShow, setSearchShow] = useState(false);
  const [moreShow, setMoreShow] = useState(false);
  const navigate = useNavigate();
  const homeButtonHandler = () => {
    navigate("/home");
  };

  return (
    <div
      className={`fixed top-0 left-0 h-screen mt-5 pl-[12px] pr-[56px] ${className}`}
    >
      <img
        src={LogingHeaderImage}
        alt="인스타그램 로고"
        className="w-[196px] h-[32px] mt-[30px] p-0"
      />
      <div>
        <div className="flex flex-col gap-7 mt-10 realative">
          <button onClick={homeButtonHandler}>
            <div className="flex flex-row gap-4 ">
              <HomeIcon
                fill="black"
                stroke="black"
                className="w-[35px] h-[30px]"
              />
              <p>홈</p>
            </div>
          </button>
          <button
            onClick={() => setSearchShow(true)}
            className="flex items-center gap-2"
          >
            <div className="relative">
              <Search className="w-[35px] h-[30px]" />

              {searchShow && (
                <div
                  className="absolute left-full top-0 w-64 bg-white border p-2 rounded shadow-lg animate-slide-from-left z-50"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="text"
                    placeholder="검색..."
                    className="w-full p-2 border rounded"
                    autoFocus
                  />
                  <button
                    onClick={() => setSearchShow(false)}
                    className="mt-2 text-blue-500 font-semibold"
                  >
                    닫기
                  </button>
                </div>
              )}
            </div>

            <p>검색</p>
          </button>

          <div className="flex flex-row gap-2">
            <Compass className="w-[35px] h-[30px]" />
            <p>탐색 탭</p>
          </div>
          <div className="flex flex-row gap-2">
            <YoutubeIcon className="w-[35px] h-[30px]" />
            <p>릴스</p>
          </div>
          <div className="flex flex-row gap-2">
            <Send className="w-[35px] h-[30px]" />
            <p>메시지</p>
          </div>
          <div className="flex flex-row gap-2">
            <Heart className="w-[35px] h-[30px]" />
            <p>알림</p>
          </div>
          <div className="flex flex-row gap-2">
            <SquarePlus className="w-[35px] h-[30px]" />
            <p>만들기</p>
          </div>
          <div className="flex flex-row gap-2">
            <SquareKanban className="w-[35px] h-[30px]" />
            <p>대시보드</p>
          </div>
          <div className="flex flex-row gap-2">
            <img
              src={YummyProfile}
              alt="프로필 사진"
              className="w-[35px] h-[30px] rounded-full"
            />
            <p>프로필</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 mt-[60px]">
        <div className="relative">
          <button
            onClick={() => setMoreShow((prev) => !prev)}
            className="flex flex-row gap-2"
          >
            <TextAlignJustify className="w-[35px] h-[35px]" />
            <p>더보기</p>
          </button>
          {moreShow && (
            <div className="absolute bottom-0 mb-[36px]">
              <TextAlignJustifyModal />
            </div>
          )}
        </div>
        <div className="flex flex-row gap-2">
          <Boxes className="w-[35px] h-[30px]" />
          <p>Meta의 다른 앱</p>
        </div>
      </div>
    </div>
  );
};

export default HomeLeft;
