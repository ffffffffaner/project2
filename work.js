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
      alert(`You clicked on the word: ${word}`);
    });
  });
}
const submitButton = document.getElementById("submit");
const inputword = document.getElementById("input");
submitButton.addEventListener("click", () => {
  const word = inputword.value.trim();
replace(word);
});