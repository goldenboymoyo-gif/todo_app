const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = input.value.trim();

    if (text === "") return;

    addTodo(text);

    input.value = "";
});

function addTodo(text) {
    const li = document.createElement("li");
    li.classList.add("todo");

    li.innerHTML = `
        <label>
            <input type="checkbox">
            <div class="custom-checkbox">
                <svg viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
        </label>

        <p class="todo-text">${text}</p>

        <button class="delete-button">
            <svg viewBox="0 0 24 24">
                <path d="M3 6h18"></path>
                <path d="M8 6V4h8v2"></path>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
            </svg>
        </button>
    `;

    // DELETE
    li.querySelector(".delete-button").addEventListener("click", () => {
        li.remove();
    });

    const checkbox = li.querySelector("input[type='checkbox']");
    checkbox.addEventListener("change", () => {
        li.classList.toggle("done");
    });

    list.appendChild(li);
}