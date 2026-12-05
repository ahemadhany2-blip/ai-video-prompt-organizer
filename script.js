
const form = document.getElementById("prompt-form");
const titleInput = document.getElementById("prompt-title");
const textInput = document.getElementById("prompt-text");
const list = document.getElementById("prompt-list");

let prompts = JSON.parse(
  localStorage.getItem("video-prompts") || "[]"
);

function renderPrompts() {
  list.innerHTML = "";

  prompts.forEach((prompt, index) => {
    const card = document.createElement("div");
    card.className = "prompt-card";

    const title = document.createElement("h3");
    title.textContent = prompt.title;

    const text = document.createElement("p");
    text.textContent = prompt.text;

    const copy = document.createElement("button");
    copy.textContent = "Copy Prompt";

    copy.onclick = async () => {
      await navigator.clipboard.writeText(prompt.text);
      copy.textContent = "Copied!";
      setTimeout(() => copy.textContent = "Copy Prompt", 1500);
    };

    const remove = document.createElement("button");
    remove.textContent = "Delete";

    remove.onclick = () => {
      prompts.splice(index, 1);
      savePrompts();
    };

    card.append(title, text, copy, remove);
    list.appendChild(card);
  });
}

function savePrompts() {
  localStorage.setItem("video-prompts", JSON.stringify(prompts));
  renderPrompts();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  prompts.unshift({
    title: titleInput.value.trim(),
    text: textInput.value.trim()
  });

  savePrompts();
  form.reset();
});

renderPrompts();
