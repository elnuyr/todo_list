const form = document.getElementById("listForm");
const input = document.getElementById("input");
const allList = document.getElementById("allList");


form.addEventListener("submit", function (event) {
    event.preventDefault();

    const value = input.value.trim();
    if (value === "") {
        alert("bos gondermek olmaz");
        return;
    }

    
    const task = document.createElement("div");
    task.className = "task";

  
    const p = document.createElement("p");
    p.textContent = value;

    
    const checkBtn = document.createElement("button");
    checkBtn.textContent = "✔";
    checkBtn.className = "check";

   
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "delete";

   
    checkBtn.addEventListener("click", function () {
        p.classList.toggle("done");  
    });

    
    deleteBtn.addEventListener("click", function () {
        task.remove();
    });
    
    task.appendChild(p);
    task.appendChild(checkBtn);
    task.appendChild(deleteBtn);
    allList.appendChild(task);
    input.value = "";
});
