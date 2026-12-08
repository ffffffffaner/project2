function replace(word) {
  const replacements = document.querySelectorAll(".content");
  replacements.forEach((replacement) => {
    replacement.innerHTML = replacement.innerHTML.replace(
      new RegExp(`\\b${word}\\b`, "gi"),
      `<span class="underLine">${word}</span>`,
    );
  });
  document.querySelectorAll(".underLine").forEach((element) => {
    element.addEventListener("click", () => {
      const wordItself = document.getElementById("word-itself");
      const wordMeaning = document.getElementById("word-meaning");
      wordItself.textContent = word;
      wordMeaning.textContent =word;
      const bottomSheet = document.querySelector(".bottom-sheet");
      bottomSheet.classList.add("show");
    });
  });
}
const submitButton = document.getElementById("submit");
const inputword = document.getElementById("input");
submitButton.addEventListener("click", () => {
  const word = inputword.value.trim();
replace(word);
});

const body = document.body;
body.addEventListener("click", (event) => {
  const bottomSheet = document.querySelector(".bottom-sheet");
  if (!event.target.closest(".bottom-sheet") && !event.target.closest(".underLine")) {
    bottomSheet.classList.remove("show");
  }
});