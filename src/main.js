import "./style.css";
const addBtn = document.getElementById("add-task-button");
const listOfTask = document.getElementById("task-list");
const toggleThemeBtn = document.getElementById("toggle-theme");

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
  toggleThemeBtn.textContent = "Dark mode";
} else {
  document.documentElement.classList.remove("dark");
  toggleThemeBtn.textContent = "Light mode";
}

toggleThemeBtn.addEventListener("click", () => {
  // đổi giao diện
  document.documentElement.classList.toggle("dark");

  // kiểm tra đang ở chế độ nào
  const isDark = document.documentElement.classList.contains("dark");

  // đổi nội dung nút
  toggleThemeBtn.textContent = isDark ? "Dark mode" : "Light mode";

  // (tuỳ chọn) lưu lại vào localStorage để nhớ chế độ
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

let userTaskList;

try {
  const storedData = localStorage.getItem("userTaskList");
  userTaskList = storedData ? JSON.parse(storedData) : [];
} catch (error) {
  console.error("Lỗi khi đọc localStorage:", error);
  userTaskList = [];
}

function renderList(value) {
  const newTask = `<li id="${
    value.id
  }" class="flex w-full max-w-lg shadow-md gap-4 p-3 h-15 justify-center items-center
          bg-white dark:bg-gray-700 
          text-gray-900 dark:text-gray-100 
            rounded-xl ">
      <h2 class="w-full h-auto text-2xl text-start indent-6 ${
        value.completed ? "line-through text-gray-400" : ""
      }">
        ${value.text}
      </h2>
      <div class="flex gap-4">
        <button class="completed w-10 h-10 rounded-xl bg-green-200 hover:bg-green-300 dark:bg-green-700 dark:hover:bg-green-600">✅</button>
        <button class="delete w-10 h-10 rounded-xl bg-red-200 hover:bg-red-300 dark:bg-red-700 dark:hover:bg-red-600">❎</button>
      </div>
    </li>`;
  listOfTask.insertAdjacentHTML("beforeend", newTask);
}

addBtn.addEventListener("click", function () {
  const taskInput = document.getElementById("task-input");
  const id = Date.now();

  if (taskInput.value === "") {
    alert("Enter your task");
    return;
  }
  const newTask = `<li id="${id}" class="flex w-full max-w-md shadow-md h-15
                    bg-white dark:bg-gray-800 
                    text-gray-900 dark:text-gray-100 
                      rounded-xl transition-colors duration-300">
                      <h2 completed="false" class="w-full h-auto text-2xl text-start indent-6">${taskInput.value}</h2>
                      <div class="flex gap-2">
                        <button class="completed w-10 h-10 rounded-xl bg-green-200 hover:bg-green-300 dark:bg-green-700 dark:hover:bg-green-600">✅</button>
                        <button class="delete w-10 h-10 rounded-xl bg-red-200 hover:bg-red-300 dark:bg-red-700 dark:hover:bg-red-600">❎</button>
                      </div>
                  </li>`;

  userTaskList.push({
    id: id,
    text: taskInput.value,
    completed: false,
  });

  localStorage.setItem("userTaskList", JSON.stringify(userTaskList));

  listOfTask.insertAdjacentHTML("beforeend", newTask);
  taskInput.value = "";
});

listOfTask.addEventListener("click", (event) => {
  if (event.target.classList.contains("completed")) {
    const title = event.target.closest("li").querySelector("h2");
    title.classList.toggle("line-through");
    title.classList.toggle("text-gray-400");
    const isCompleted = title.getAttribute("completed");
    title.setAttribute("completed", !isCompleted);

    userTaskList = userTaskList.map((task) => {
      if (task.id === Number(event.target.closest("li").id)) {
        task.completed = !task.completed;
      }
      return task;
    });
    localStorage.setItem("userTaskList", JSON.stringify(userTaskList));
  }

  if (event.target.classList.contains("delete")) {
    event.target.closest("li").remove();
    userTaskList = userTaskList.filter(
      (taskList) => taskList.id !== Number(event.target.closest("li").id)
    );
    localStorage.setItem("userTaskList", JSON.stringify(userTaskList));
  }
});

userTaskList.forEach((task) => renderList(task));
