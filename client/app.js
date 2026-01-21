//바닐라 자바스크립트

const sub = document.getElementById("sub");
const input = document.getElementById("wordInput");
const input2 = document.getElementById("wordInput2");
const addBtn = document.getElementById("addBtn");
const chgBtn = document.getElementById("chgBtn");
const list = document.getElementById("wordList");

const dialog = document.getElementById("dialog");
const dialogMsg = document.getElementById("dialogMsg");
const okBtn = document.getElementById("okBtn");

let focusTarget = null;

const API = "http://localhost:3001/api/words2";

let editId = 0;
let editFlg = false;

const renderButton = () => {
  if (!editFlg) {
    chgBtn.style.display = "none";
    addBtn.style.display = "inline-block";
  } else {
    addBtn.style.display = "none";
    chgBtn.style.display = "inline-block";
  }
};

//서버에서 목록가져오기
const loadTodos = async () => {
  const res = await fetch(API);
  const todos = await res.json();
  list.innerHTML = "";
  todos.forEach(addTodoToDOM);
};
loadTodos();
sub.textContent = "자바스크립트";

// DOM에 todo 추가
const addTodoToDOM = (todo) => {
  const li = document.createElement("li");
  li.textContent = todo.word + " - " + todo.definition;

  const deleteBtn = document.createElement("button");
  const editBtn = document.createElement("button");
  deleteBtn.textContent = "delete";
  editBtn.textContent = "edit";
  deleteBtn.style.cssText = `
    padding: 1px;
    font-size: 12px;
    width: 40px;
    background-color: grey;
    margin-left:10px;
    margin-right:10px;
  `;
  editBtn.style.cssText = `
    padding: 1px;
    font-size: 12px;
    width: 40px;
    background-color: grey;
  `;
  deleteBtn.addEventListener("click", async () => {
    await fetch(`${API}/${todo.id}`, {
      method: "DELETE",
    });
    li.remove();
  });

  editBtn.addEventListener("click", async () => {
    input.value = todo.word;
    input2.value = todo.definition;
    editFlg = true;
    editId = todo.id;
    renderButton();
  });

  li.appendChild(deleteBtn);
  li.appendChild(editBtn);
  list.appendChild(li);
};

// 추가 버튼
addBtn.addEventListener("click", async () => {
  const text = input.value;
  const text2 = input2.value;
  if (text === "") {
    openDialog("단어를 입력하세요", input);
    return;
  }
  if (text2 === "") {
    openDialog("뜻을 입력하세요", input2);
    return;
  }

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      word: text,
      definition: text2,
    }),
  });

  const newTodo = await res.json();
  addTodoToDOM(newTodo);
  input.value = "";
  input2.value = "";
});

//수정 버튼 실시
chgBtn.addEventListener("click", async () => {
  const text = input.value;
  const text2 = input2.value;
  if (text === "") {
    openDialog("단어를 입력하세요", input);
    return;
  }
  if (text2 === "") {
    openDialog("뜻을 입력하세요", input2);
    return;
  }

  await fetch(`${API}/${editId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      word: text,
      definition: text2,
    }),
  });

  editFlg = false;
  editId = 0;
  input.value = "";
  input2.value = "";
  //버튼교환
  renderButton();
  //수정완료후 재취득
  loadTodos();
});

// 다이얼로그 열기
const openDialog = (msg, target) => {
  dialogMsg.textContent = msg;
  dialog.classList.remove("hidden");
  focusTarget = target;

  // 버튼에 포커스
  okBtn.focus();
};

// 닫기
okBtn.addEventListener("click", () => {
  dialog.classList.add("hidden");

  // 닫힌 후 포커스 복원
  focusTarget?.focus();
});

// addBtn.addEventListener("click", () => {
//   const word = input.value;
//   console.log("www : ", word);

//   if (word === "") {
//     alert("error");
//     return;
//   }

//   const li = document.createElement("li");
//   li.textContent = word;

//   const deleteBtn = document.createElement("button");
//   deleteBtn.textContent = "delete";
//    서버연결없이 화면만만들때 돔객체자체를 기억(클로져)해서 삭제시 기억한 객체(기준이됨)만 삭제가능하지만 서버연결시에는 돔이아닌 데티어의고유아이디가 모든기준이됨
//   deleteBtn.addEventListener("click", () => {
//     list.removeChild(li);
//   });

//   li.appendChild(deleteBtn);
//   list.appendChild(li);

//   // 입력 초기화
//   input.value = "";
// });
