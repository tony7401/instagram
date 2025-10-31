import React, { useEffect, useState } from "react";
import { Bookmark, Ellipsis, Heart, MessageCircle, Send } from "lucide-react";
import MessageCircleModal from "./Modal/MessageCircleModal";
import EllipsisModal from "./Modal/EllipsisModal";

const PostCard = ({ profileImg, userName, time, postImg }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [commentOpen, setCommentOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isEllipsisOpen, setIsEllipsisOpen] = useState(false);
  // 댓글창 상태 관리 댓글 불러오기
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem("commentList");
    return saved
      ? JSON.parse(saved)
      : [
          { user: "user1", text: "귀여워요!" },
          { user: "user2", text: "좋아요" },
        ];
  });

  // 댓글 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem("commentList", JSON.stringify(comments));
  }, [comments]);

  const toggleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <div className="flex flex-col gap-5">
      {/* 게시글 헤더 */}
      <div className="flex flex-row items-center gap-2">
        <img
          src={profileImg}
          alt="프로필 사진"
          className="w-8 h-8 rounded-full"
        />
        <div className="flex gap-2">
          <p className="font-semibold">{userName}</p>
          <p className="text-gray-400"> • {time}</p>
        </div>
        <button onClick={() => setIsEllipsisOpen(true)} className="ml-auto">
          <Ellipsis />
        </button>
      </div>

      {/* 게시글 이미지 */}
      <img
        src={postImg}
        alt="게시글"
        className="w-[468px] h-[622px] object-cover"
      />

      {/* 좋아요 수 */}
      <div className="text-sm font-medium">
        {likeCount > 0 ? (
          <p>{likeCount}명이 좋아합니다</p>
        ) : (
          <p className="text-gray-400">가장 먼저 좋아요를 눌러보세요</p>
        )}
      </div>

      {/* 액션 버튼 */}
      <div className="flex flex-row gap-5 -mt-2">
        <button onClick={toggleLike}>
          <Heart
            fill={liked ? "red" : "none"}
            stroke={liked ? "red" : "black"}
            className="w-7 h-7"
          />
        </button>
        <button onClick={() => setCommentOpen(true)}>
          <MessageCircle className="w-7 h-7" />
        </button>
        <Send className="w-7 h-7" />
        <button onClick={() => setSaved((prev) => !prev)} className="ml-auto">
          <Bookmark fill={saved ? "black" : "none"} className="w-7 h-7" />
        </button>
      </div>

      {/* 모달 */}
      {commentOpen && (
        <MessageCircleModal
          onClose={() => setCommentOpen(false)}
          imageSrc={postImg}
          userName={userName}
          profileImg={profileImg}
          comments={comments}
          setComments={setComments}
        />
      )}
      {isEllipsisOpen && (
        <EllipsisModal onClose={() => setIsEllipsisOpen(false)} />
      )}
    </div>
  );
};

export default PostCard;
