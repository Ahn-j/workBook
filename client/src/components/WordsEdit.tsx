import type { ChangeEvent, Dispatch, SetStateAction } from "react";
import { useEffect, useRef, useState } from "react";
import { CheckDialog } from "./dialog/CheckDialog";
import type { data } from "../App";

type params = {
  newWord: Dispatch<SetStateAction<string>>;
  newDefinition: Dispatch<SetStateAction<string>>;
  editData: data;
  handleEditBtn: Dispatch<SetStateAction<boolean>>;
};

export const WordsEdit = ({
  newWord,
  newDefinition,
  editData,
  handleEditBtn,
}: params) => {
  const [word, setWord] = useState<string>("");
  const [definition, setDefinition] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);
  const wordRef = useRef<HTMLInputElement>(null);
  const defRef = useRef<HTMLInputElement>(null);
  const [focusTarget, setFocusTarget] = useState<"word" | "definition" | null>(
    null
  );

  console.log("editDataeditDataeditData : ", editData);
  console.log("word : ", word);
  console.log("definition : ", definition);

  useEffect(() => {
    wordRef.current?.focus();
  }, []);

  useEffect(() => {
    setWord(editData[0].word);
    setDefinition(editData[0].definition);
  }, [editData]);

  const handleChgWord = (e: ChangeEvent<HTMLInputElement>) => {
    console.log("dsdsd : ", e.target.value);
    setWord(e.target.value);
  };
  const handleChgDefinition = (e: ChangeEvent<HTMLInputElement>) => {
    setDefinition(e.target.value);
  };

  const handleCloseBtn = () => {
    setOpen(false);

    // 다이얼로그 닫힌 뒤 포커스 이동
    setTimeout(() => {
      if (focusTarget === "word") {
        wordRef.current?.focus();
      } else if (focusTarget === "definition") {
        defRef.current?.focus();
      }
      setFocusTarget(null);
    }, 0);
  };

  const handleEditClick = () => {
    if (word === "") {
      console.log("1");
      setFocusTarget("word");
      setOpen(true);
      return;
    }

    if (definition === "") {
      setFocusTarget("definition");
      setOpen(true);
      return;
    }

    handleEditBtn(true);
    newWord(word);
    newDefinition(definition);

    //初期化
    setWord("");
    setDefinition("");
    wordRef.current?.focus();
  };

  return (
    <>
      <CheckDialog
        open={open}
        message={
          word === ""
            ? "단어를 입력해주세요"
            : definition === ""
            ? "뜻을 입력해주세요"
            : ""
        }
        onClose={handleCloseBtn}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "25px",
          paddingBottom: "25px",
          backgroundColor: "grey",
          alignItems: "center",
        }}
        // onKeyDown={handleKeyDown}
      >
        <h3>単語を修正してください</h3>

        <input
          ref={wordRef}
          name="word"
          value={word}
          onChange={handleChgWord}
          style={{ width: "200px" }}
          onKeyDown={(e) => {
            // ⭐ IME 조합 중이면 무시
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter") {
              e.preventDefault();
              e.stopPropagation();
              console.log(">?>>> : ", e.nativeEvent);
              if (word === "") {
                console.log("nnononon");
                setFocusTarget("word");
                setOpen(true);
              } else {
                defRef.current?.focus();
              }
            }
          }}
        />

        <h3>意味を修正してください</h3>

        <input
          ref={defRef}
          value={definition}
          onChange={handleChgDefinition}
          style={{ width: "200px" }}
          onKeyDown={(e) => {
            // ⭐ IME 조합 중이면 무시
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter") {
              e.preventDefault();
              e.stopPropagation();
              if (definition === "") {
                setFocusTarget("definition");
                setOpen(true);
              } else {
                handleEditClick();
              }
            }
          }}
        />
      </div>
      <div style={{ marginTop: "25px", marginBottom: "15px" }}>
        <button style={{ width: "40vh" }} onClick={handleEditClick}>
          修正
        </button>
      </div>
    </>
  );
};
