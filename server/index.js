// const express = require("express");
// const cors = require("cors");

// const app = express();
// const PORT = 3001;

// app.use(cors());
// app.use(express.json());

// let words = [];

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

// // 단어 목록 조회
// app.get("/api/words", (req, res) => {
//   res.json(words);
// });

// // 단어 추가
// app.post("/api/words", (req, res) => {
//   const { word, definition } = req.body;

//   if (!word || !definition) {
//     return res.status(400).json({ error: "필수값 누락" });
//   }

//   const newWord = {
//     id: Date.now(),
//     word,
//     definition,
//   };

//   words.push(newWord);
//   res.status(201).json(newWord);
// });

// //단어 삭제 동적아이디
// app.delete("/api/words/:id", (req, res) => {
//   const id = Number(req.params.id);

//   words = words.filter((w) => w.id !== id);
//   res.status(204).end();
// });

// //단어 수정
// app.patch("/api/words/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const { word, definition } = req.body;

//   const target = words.find((w) => w.id === id);
//   if (!target) {
//     return res.status(404).json({ message: "Not found" });
//   }

//   target.word = word;
//   target.definition = definition;

//   res.json(target);
// });

//server start
//node index.js

//1/9추가
// 익스프레스만 사용시에 데이터를 간단히 씨알유디 할수있다
// 익스프레스에는 메모리저장기능이 없어서
// 서버를 재기동하면 데이터가 초기화된다

// 그래서
// 익스프레스에 fs모듈을 추가해서 사용한다면 쉽게 영구저장까지 가능하다

//fs모듈 추가하여 사용하는법(설치할 필요없음)
// const express = require("express");
// const cors = require("cors");

// const app = express();
// const PORT = 3001;

// const fs = require("fs");
// const path = require("path");

// const DATA_PATH = path.join(__dirname, "words.json");

// app.use(cors());
// app.use(express.json());

// const readWords = () => {
//   return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
// };

// const writeWords = (data) => {
//   fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
// };

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

// // 단어 목록 조회
// app.get("/api/words", (req, res) => {
//   const words = readWords();
//   res.json(words);
// });

// // 단어 추가
// app.post("/api/words", (req, res) => {
//   const { word, definition } = req.body;

//   if (!word || !definition) {
//     return res.status(400).json({ error: "필수값 누락" });
//   }

//   const words = readWords();

//   const newWord = {
//     id: Date.now(),
//     word,
//     definition,
//   };

//   words.push(newWord);

//   writeWords(words);

//   res.status(201).json(newWord);
// });

// //단어 삭제 동적아이디
// app.delete("/api/words/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const words = readWords();

//   const filtered = words.filter((w) => w.id !== id);
//   writeWords(filtered);

//   res.status(204).end();
// });

// //단어 수정
// app.patch("/api/words/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const { word, definition } = req.body;

//   const words = readWords();

//   const target = words.find((w) => w.id === id);
//   if (!target) {
//     return res.status(404).json({ message: "Not found" });
//   }

//   target.word = word;
//   target.definition = definition;

//   writeWords(words);

//   res.json(target);
// });

//SQLite을 사용하여 디비의 느낌으로(SQLite3 설치)
// const express = require("express");
// const cors = require("cors");
// const db = require("./db");

// const app = express();
// const PORT = 3001;

// app.use(cors());
// app.use(express.json());

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

// //이하의 에이피아이 단어??들은 따로 분히해서 작성해도됨

// // 단어 목록 조회
// app.get("/api/words", (req, res) => {
//   db.all("SELECT * FROM words", [], (err, rows) => {
//     if (err) return res.status(500).json(err);
//     res.json(rows);
//   });
// });

// // 단어 추가
// app.post("/api/words", (req, res) => {
//   const { word, definition } = req.body;

//   if (!word || !definition) {
//     return res.status(400).json({ error: "필수값 누락" });
//   }

//   db.run(
//     "INSERT INTO words (word, definition) VALUES (?, ?)",
//     [word, definition],
//     function (err) {
//       if (err) return res.status(500).json(err);

//       res.status(201).json({
//         id: this.lastID,
//         word,
//         definition,
//       });
//     }
//   );
// });

// //단어 삭제 동적아이디
// app.delete("/api/words/:id", (req, res) => {
//   db.run("DELETE FROM words WHERE id = ?", [req.params.id]);
//   res.status(204).end();
// });

// //단어 수정
// app.patch("/api/words/:id", (req, res) => {
//   const { word, definition } = req.body;

//   db.run(
//     "UPDATE words SET word = ?, definition = ? WHERE id = ?",
//     [word, definition, req.params.id],
//     function (err) {
//       if (err) return res.status(500).json(err);
//       res.json({ id: req.params.id, word, definition });
//     }
//   );
// });

//설정한 dblite에다가 prisma 를추가하면 더욱 간단하게 사용가능
//prisma는  노즈용 ORM(Object Relational Mapper)
//sql을 직적 안써도 코드로 디비을 안전하게 다루게 해주는 도구
//npx prisma init 로 하면 prisma폴더가 생기고 .env에 설정이 추가됨
//그후 schema.prisma 에 필요한 설정 추가
// datasource db {
//   provider = "sqlite"
//   url      = "file:./dev.db"
// }

// generator client {
//   provider = "prisma-client-js"
// }

// model Word {
//   id         Int    @id @default(autoincrement())
//   word       String
//   definition String
// }

// 다음에 npx prisma migrate dev --name init 로 디비를 생성
//dev.db 가 생성됨

//프리시마 연결
//npx prisma studio 로 브라우저에서 내용 볼 수있음
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

//이하의 에이피아이 단어??들은 따로 분히해서 작성해도됨

// 단어 목록 조회
app.get("/api/words", async (req, res) => {
  const words = await prisma.word.findMany();
  res.json(words);
});

// 단어 목록 조회2
app.get("/api/words2", async (req, res) => {
  const words = await prisma.word2.findMany();
  res.json(words);
});

// 단어 추가
app.post("/api/words", async (req, res) => {
  const { word, definition } = req.body;

  const newWord = await prisma.word.create({
    data: { word, definition },
  });

  res.status(201).json(newWord);
});

// 단어 추가2
app.post("/api/words2", async (req, res) => {
  const { word, definition } = req.body;

  const newWord = await prisma.word2.create({
    data: { word, definition },
  });

  res.status(201).json(newWord);
});

//단어 삭제 동적아이디
app.delete("/api/words/:id", async (req, res) => {
  await prisma.word.delete({
    where: { id: Number(req.params.id) },
  });
  res.status(204).end();
});

//단어 삭제 동적아이디2
app.delete("/api/words2/:id", async (req, res) => {
  await prisma.word2.delete({
    where: { id: Number(req.params.id) },
  });
  res.status(204).end();
});

//단어 수정
app.patch("/api/words/:id", async (req, res) => {
  const { word, definition } = req.body;

  const updated = await prisma.word.update({
    where: { id: Number(req.params.id) },
    data: { word, definition },
  });

  res.json(updated);
});

//단어 수정2
app.patch("/api/words2/:id", async (req, res) => {
  const { word, definition } = req.body;

  const updated = await prisma.word2.update({
    where: { id: Number(req.params.id) },
    data: { word, definition },
  });

  res.json(updated);
});
