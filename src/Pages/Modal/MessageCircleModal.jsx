import { Ellipsis } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import EllipsisModal from "./EllipsisModal";
import CommentSection from "../CommentSection";

const MessageCircleModal = ({
  onClose,
  imageSrc,
  profileImg,
  userName,
  setComments,
  comments,
}) => {
  const [showElipsis, setShowElipsis] = useState(false);

  const handleElipsisToggle = () => {
    setShowElipsis((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") onClose();
  };

  const modalRef = useRef(null);
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.focus();
    }
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      tabIndex={-1}
      ref={modalRef}
      onKeyDown={handleKeyDown}
    >
      {/* 닫기 버튼 */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-xl font-bold z-50"
      >
        ×
      </button>

      <div className="w-[1200px] h-[770px] bg-white rounded-lg grid grid-cols-2 relative">
        {/* 왼쪽: 이미지 */}
        <div className="flex w-full h-full">
          <img
            src={imageSrc}
            alt="게시글"
            className="max-w-full max-h-full object-cover"
          />
        </div>

        {/* 오른쪽: 댓글창 */}
        <CommentSection
          profileImg={profileImg}
          userName={userName}
          comments={comments}
          setComments={setComments}
          showElipsis={showElipsis}
          handleElipsisToggle={handleElipsisToggle}
          setShowElipsis={setShowElipsis}
        />
      </div>
    </div>
  );
};

export default MessageCircleModal;
