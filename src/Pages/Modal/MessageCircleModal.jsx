import { Ellipsis } from "lucide-react";
import React, { useState } from "react";
import EllipsisModal from "./EllipsisModal";

const MessageCircleModal = ({
  onClose,
  imageSrc,
  comments,
  profileImg,
  userName,
}) => {
  const [showElipsis, setShowElipsis] = useState(false);
  const [commentList, setCommentList] = useState(comments);
  const [inputValue, setInputValue] = useState("");
  const handleElipsisToggle = () => {
    setShowElipsis((prev) => !prev);
  };
  const handlePostComment = () => {
    if (inputValue.trim() === "") return;
    const newComment = {
      user: "나",
      text: inputValue,
    };
    setCommentList((prev) => [...prev, newComment]);
    setInputValue("");
  };
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* 모달 바깥 기준 우측 상단 X 버튼 */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-xl font-bold z-50"
      >
        ×
      </button>

      <div className="w-[1200px] h-[770px] bg-white rounded-lg grid grid-cols-2 relative">
        {/* 좌측: 게시글 이미지 */}
        <div className="flex w-full h-full">
          <img
            src={imageSrc}
            alt="게시글"
            className="max-w-full max-h-full object-cover"
          />
        </div>

        {/* 우측: 댓글창 */}
        <div className="flex flex-col justify-between py-6">
          <div className="flex flex-row itmes-center border-b-2 pb-3 px-3 border-gray-300">
            <button>
              <img
                className="w-[32px] h-[32px] object-cover rounded-full mr-3 "
                src={profileImg}
              />
            </button>
            <div>{userName}</div>
            <button className="ml-auto" onClick={handleElipsisToggle}>
              <Ellipsis />
            </button>
            {showElipsis && (
              <EllipsisModal onClose={() => setShowElipsis(false)} />
            )}
          </div>
          <div className="overflow-y-auto h-full p-3">
            {commentList.map((comment, index) => (
              <div key={index} className="mb-3">
                <span className="font-semibold">{comment.user}: </span>
                <span>{comment.text}</span>
              </div>
            ))}
          </div>

          {/* 댓글 입력창 */}
          <div className="mt-2 border-t border-gray-300 flex flex-row">
            <input
              type="text"
              placeholder="댓글 달기..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-1000 h-9 px-3 outline-none border-none justify-center"
            />
            <button
              className="text-blue-500 p-3 h-4 ml-auto"
              onClick={handlePostComment}
            >
              게시
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageCircleModal;
