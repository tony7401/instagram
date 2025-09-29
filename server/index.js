// server/index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

app.post("/register", (req, res) => {
  const { id, password, name, userName } = req.body;

  // 간단히 콘솔에 찍어보기
  console.log("회원가입 정보:", { id, password, name, userName });

  // 여기서 DB에 저장하는 로직을 넣을 수 있어요.
  // 지금은 그냥 성공했다고 응답
  res.json({ message: "회원가입 성공!" });
});

app.listen(PORT, () => {
  console.log(`서버 실행중: http://localhost:${PORT}`);
});
