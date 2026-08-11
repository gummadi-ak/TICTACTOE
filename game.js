let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".class");
let msgContainer = document.querySelector(".container-msg");
let msg = document.querySelector("#msg");

let true0 = true;

let winningPatterns = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("button was clicked");
    if (true0 == true) {
      box.innerText = "x";
      true0 = false;
    } else {
      box.innerText = "O";
      true0 = true;
    }
    box.disabled = true;
    checkWinner(boxes);
  });
});

const showWinner = (winner) => {
  msg.innerText = `congrats ${winner} won the game`;
  msgContainer.classList.remove("hide");
};

const checkWinner = () => {
  for (let pattern of winningPatterns) {
    postVal1 = boxes[pattern[0]].innerText;
    postVal2 = boxes[pattern[1]].innerText;
    postVal3 = boxes[pattern[2]].innerText;

    if (postVal1 !== "" && postVal2 !== "" && postVal3 !== "") {
      if (postVal1 == postVal2 && postVal2 == postVal3) {
        console.log("winner", postVal1);
        showWinner(postVal1);
      }
    }
  }
};
