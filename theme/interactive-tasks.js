document.addEventListener("DOMContentLoaded", () => {
    const main = document.querySelector("main");
    if (!main) return;

    // Convert Unicode ballot box cells (☐) in tables into native checkboxes
    main.querySelectorAll("td").forEach((cell) => {
        if (cell.children.length === 0 && cell.textContent.trim() === "☐") {
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";

            const labelCell = cell.nextElementSibling;
            const labelText = labelCell ? labelCell.textContent.trim() : "";
            checkbox.setAttribute(
                "aria-label",
                labelText ? `Mark "${labelText}" as done` : "Mark task as done"
            );

            cell.textContent = "";
            cell.appendChild(checkbox);
        }
    });

    const checkboxes = main.querySelectorAll('input[type="checkbox"]');
    const pageKey = `mdbook-tasks-${window.location.pathname}`;

    let saved = {};
    try {
        saved = JSON.parse(localStorage.getItem(pageKey) || "{}");
    } catch {
        saved = {};
    }

    checkboxes.forEach((box, index) => {
        box.disabled = false;
        box.style.cursor = "pointer";

        if (saved[index] !== undefined) {
            box.checked = Boolean(saved[index]);
        }

        box.addEventListener("change", () => {
            saved[index] = box.checked;
            try {
                localStorage.setItem(pageKey, JSON.stringify(saved));
            } catch {
                // Ignore storage quota or privacy-mode errors
            }
        });
    });
});
