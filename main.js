let text = document.querySelector("input[type='text']");
let submits = document.querySelector("input.add");
let tasks = document.querySelector(".tasks");

// زر حذف عالمي
let button = document.createElement("button");
button.textContent = "Delete";

function addAndDeleteTask() {
  let value = text.value.trim();
  if (value === "") return;

  // إنشاء div
  let div = document.createElement("div");
  div.textContent = value;

  tasks.appendChild(div);

  // تحديث أسماء div
  let kids = Array.from(tasks.children);
  kids.forEach((child, i) => {
    child.className = `task${i + 1}`;
  });

  // حفظ المهمة في localStorage
  localStorage.setItem(div.className, div.innerHTML);
  console.log(div.innerText);

  // إنشاء زر حذف للـ div
  let btn = button.cloneNode(true);
  btn.addEventListener("click", function () {
    let parent = this.parentElement;
    parent.remove();
    localStorage.removeItem(parent.className); // حذف من localStorage عند الحذف
  });
  div.appendChild(btn);

  text.value = "";
}

window.addEventListener("load", () => {
  if (localStorage.length > 0) {
    for (let i = 0; i < localStorage.length; i++) {
      let div = document.createElement("div");
      div.className = localStorage.key(i);
      div.textContent = localStorage.getItem(`task${i + 1}`);
      let btn = button.cloneNode(true);
      btn.addEventListener("click", function () {
        let parent = this.parentElement;
        parent.remove();
        localStorage.removeItem(parent.className); // حذف من localStorage عند الحذف
      });
      div.appendChild(btn);
      tasks.appendChild(div);
    }
  }
});

submits.addEventListener("click", () => {
  addAndDeleteTask();
});
