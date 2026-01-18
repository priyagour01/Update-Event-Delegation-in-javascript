document.getElementById("todo").addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    e.target.style.textDecoration = "line-through";
    console.log("Completed:", e.target.innerText);
  }
});

document.getElementById("addTask").onclick = function() {
  let task = document.getElementById("task").value;
  let li = document.createElement("li");
  li.innerText = task;
  document.getElementById("todo").appendChild(li);
 
  console.log("Task Added:", task);
  document.getElementById("task").value = "";
};

