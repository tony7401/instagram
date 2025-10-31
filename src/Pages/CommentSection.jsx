import React, { useState } from "react";
import { Ellipsis } from "lucide-react";
import EllipsisModal from "./Modal/EllipsisModal";

const CommentSection = ({
  profileImg,
  userName,
  comments,
  setComments,
  showElipsis,
  setShowElipsis,
  handleElipsisToggle,
}) => {
  const [inputValue, setInputValue] = useState("");

  const handlePostComment = () => {
    if (inputValue.trim() === "") return;
    const newComment = {
      user: "yummnmm2",
      text: inputValue,
    };
    setComments((prev) => [...prev, newComment]);
    setInputValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handlePostComment();
    }
  };
  const handleDeleteComment = (index) => {
    setComments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEditComment = (index) => {
    const newText = prompt("댓글을 수정하세요", comments[index].text);
    if (newText !== null) {
      setComments((prev) =>
        prev.map((comment, i) =>
          i === index ? { ...comment, text: newText } : comment
        )
      );
    }
  };

  return (
    <div className="flex flex-col h-full py-6">
      <div className="flex flex-row items-center border-b-2 pb-3 px-3 border-gray-300">
        <button>
          <img
            className="w-[32px] h-[32px] object-cover rounded-full mr-3"
            src={profileImg}
          />
        </button>
        <div>{userName}</div>
        <button className="ml-auto" onClick={handleElipsisToggle}>
          <Ellipsis />
        </button>
        {showElipsis && <EllipsisModal onClose={() => setShowElipsis(false)} />}
      </div>

      {/* 댓글 목록 */}
      <div className="flex-1 overflow-y-auto p-3">
        {comments.map((comment, index) => (
          <div key={index} className="mb-3">
            <div>
              <span className="font-semibold">{comment.user}: </span>
              <span>{comment.text}</span>
            </div>
            {comment.user === "yummnmm2" && ( // ← 작성자 본인일 때만 버튼 표시
              <div className="flex gap-2">
                <button
                  className="text-sm text-blue-500"
                  onClick={() => handleEditComment(index)}
                >
                  수정
                </button>
                <button
                  className="text-sm text-red-500"
                  onClick={() => handleDeleteComment(index)}
                >
                  삭제
                </button>
              </div>
            )}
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
          onKeyDown={handleKeyDown}
          className="w-[500px] h-9 px-3 outline-none border-none justify-center"
        />
        <button
          className="text-blue-500 p-3 h-4 ml-auto"
          onClick={handlePostComment}
        >
          게시
        </button>
      </div>
    </div>
  );
};

export default CommentSection;
