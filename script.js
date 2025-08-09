document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const priorityLevel = document.getElementById("priorityLevel");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const todoItems = document.getElementById("todoItems");
    const doneItems = document.getElementById("doneItems");
    const deleteAllBtn = document.getElementById("deleteAllBtn");
    const currentTime = document.getElementById("currentTime");

    // Update waktu
    function updateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        currentTime.textContent = now.toLocaleDateString('id-ID', options);
    }
    updateTime();

    // Tambah Task
    addTaskBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        const priority = priorityLevel.value;

        if (taskText === "") {
            alert("Tugas tidak boleh kosong!");
            return;
        }

        const li = document.createElement("li");
        li.classList.add(priority.toLowerCase());
        li.innerHTML = `
            <span>${taskText} <small>(${priority})</small></span>
            <div>
                <input type="checkbox" class="markDone">
                <button class="deleteBtn">🗑</button>
            </div>
        `;

        todoItems.appendChild(li);
        taskInput.value = "";

        // Centang untuk pindah ke Done
        li.querySelector(".markDone").addEventListener("change", (e) => {
            if (e.target.checked) {
                li.style.textDecoration = "line-through";
                doneItems.appendChild(li);
            } else {
                li.style.textDecoration = "none";
                todoItems.appendChild(li);
            }
        });

        // Tombol hapus
        li.querySelector(".deleteBtn").addEventListener("click", () => {
            li.remove();
        });
    });

    // Hapus semua
    deleteAllBtn.addEventListener("click", () => {
        if (confirm("Hapus semua tugas?")) {
            todoItems.innerHTML = "";
            doneItems.innerHTML = "";
        }
    });
});
