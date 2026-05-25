let alltask = document.querySelector(".contain");
let bottomadd = document.querySelector(".bottomadd");
let delet = document.querySelector(".delete");

// 1. استرجاع البيانات عند فتح الصفحة
window.onload = function () {
    let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
    tasks.forEach(task => createTaskElement(task.text, task.checked));
};

// وظيفة لإنشاء عنصر المهمة (لتقليل التكرار)
function createTaskElement(text, isChecked) {
    let divAdd = document.createElement("div");
    divAdd.className = "add";

    let spanAdd1 = document.createElement("span");
    spanAdd1.className = "labell";
    spanAdd1.textContent = text;
    if (isChecked) spanAdd1.style.textDecoration = "line-through";

    let spanAdd2 = document.createElement("input");
    spanAdd2.setAttribute("type", "checkbox");
    spanAdd2.className = "squer";
    spanAdd2.checked = isChecked;

    divAdd.addEventListener("click", function () {
        spanAdd2.checked = !spanAdd2.checked;
        spanAdd1.style.textDecoration = spanAdd2.checked ? "line-through" : "none";
        saveData(); // حفظ الحالة عند التغيير
    });
    spanAdd2.addEventListener("click", function () {
        spanAdd2.checked = !spanAdd2.checked;
        spanAdd1.style.textDecoration = spanAdd2.checked ? "line-through" : "none";
        saveData(); // حفظ الحالة عند التغيير
    });


    divAdd.appendChild(spanAdd2);
    divAdd.appendChild(spanAdd1);
    alltask.appendChild(divAdd);
}

// 2. وظيفة حفظ البيانات
function saveData() {
    let tasks = [];
    document.querySelectorAll(".add").forEach(taskDiv => {
        tasks.push({
            text: taskDiv.querySelector(".labell").textContent,
            checked: taskDiv.querySelector(".squer").checked
        });
    });
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// عند الإضافة
bottomadd.addEventListener("click", function () {
    let input = document.getElementById("inout");
    if (input.value === "") return alert("Please enter a task.");

    createTaskElement(input.value, false);
    saveData(); // حفظ
    input.value = "";
});

// عند الحذف
delet.addEventListener("click", function () {
    alltask.innerHTML = "";
    localStorage.removeItem("myTasks");
});