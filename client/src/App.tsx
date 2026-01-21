import { useEffect, useState } from "react";
import { WordsResister } from "./components/WordsResister";
import "./App.css";
import { WordsEdit } from "./components/WordsEdit";

export type data = {
  id: number;
  word: string;
  definition: string;
}[];

function App() {
  const [words, setWords] = useState<data>([]);
  const [editWord, setEditWord] = useState<data>([]);
  console.log("editWord : ", editWord);
  const [resistWord, setResistWord] = useState<string>("");
  const [resistDefinition, setResistDefinition] = useState<string>("");

  const [editFlg, setEditFlg] = useState<boolean>(false);
  const [editDataId, setEditDataId] = useState<number>(0);
  console.log("editFlg : ", editFlg);
  const [editBtnFlg, setEditBtnFlg] = useState<boolean>(false);
  console.log("editBtnFlg : ", editBtnFlg);
  //初期データ取得
  useEffect(() => {
    fetch("http://localhost:3001/api/words")
      .then((res) => res.json())
      .then((data) => setWords(data));
  }, []);

  //入力データ登録
  const addWord = async () => {
    const res = await fetch("http://localhost:3001/api/words", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        word: resistWord,
        definition: resistDefinition,
      }),
    });

    const newWordData = await res.json();
    console.log("DDDD ; ", newWordData);
    setWords((prev) => [...prev, newWordData]);
  };

  //修正btn 処理
  const execute = async () => {
    console.log("editDataId : ", editDataId);
    const res = await fetch(`http://localhost:3001/api/words/${editDataId}`, {
      method: "PATCH", // 또는 PUT
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        word: resistWord,
        definition: resistDefinition,
      }),
    });

    const updated = await res.json();

    setWords(words.map((w) => (w.id === editDataId ? updated : w)));
  };

  useEffect(() => {
    if (resistWord !== "" && resistDefinition !== "") {
      if (editFlg) {
        console.log("this is edit");
      } else {
        console.log("not edit this is add");
        addWord();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resistWord, resistDefinition]);

  //データ削除
  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:3001/api/words/${id}`, {
      method: "DELETE",
    });

    // 화면 상태 업데이트
    setWords(words.filter((w) => w.id !== id));
  };

  //データ修正
  const handleEdit = (id: number) => {
    console.log("edit id : ", id);
    setEditFlg(true);
    setEditDataId(id);

    const findData = words.filter((v) => v.id === id);
    console.log("findData : ", findData);

    if (findData.length > 0) {
      setEditWord(findData);
    }
  };

  useEffect(() => {
    //editBtn押下の場合
    if (editBtnFlg) {
      execute();
      setEditBtnFlg(false);
      setEditFlg(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editBtnFlg]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "darkgray",
        borderRadius: "8px",
        width: "300px",
      }}
    >
      <h1>단어장</h1>
      {words.length === 0 ? (
        <div>저장된 단어가 없습니다</div>
      ) : (
        words.map((w, i) => (
          <div key={w.id} style={{ marginBottom: "2px" }}>
            <span style={{ marginRight: "20px" }}>
              {i + 0} : {w.word} - {w.definition}
            </span>
            <button
              style={{
                padding: "1px",
                fontSize: "12px",
                backgroundColor: "grey",
                marginRight: "10px",
              }}
              onClick={() => handleDelete(w.id)}
            >
              delete
            </button>
            <button
              style={{
                padding: "1px",
                fontSize: "12px",
                width: "40px",
                backgroundColor: "grey",
              }}
              onClick={() => handleEdit(w.id)}
            >
              edit
            </button>
          </div>
        ))
      )}

      {editFlg ? (
        <WordsEdit
          newWord={setResistWord}
          newDefinition={setResistDefinition}
          editData={editWord}
          handleEditBtn={setEditBtnFlg}
        />
      ) : (
        <WordsResister
          newWord={setResistWord}
          newDefinition={setResistDefinition}
          // editFlg={editFlg}
          // editData={editWord}
        />
      )}
    </div>
  );
}

export default App;
