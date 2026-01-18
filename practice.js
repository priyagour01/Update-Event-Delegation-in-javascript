let count = 1;

// Parent event listener
document.getElementById("list").addEventListener("click", function(e) {
  if (e.target.tagName === "LI") {
    document.getElementById("output").innerText =
      "Clicked: " + e.target.innerText;
    console.log("Clicked:", e.target.innerText);
  }
});

// Dynamically add items
document.getElementById("addBtn").onclick = function() {
  let li = document.createElement("li");
  li.innerText = "Item " + count++;
  document.getElementById("list").appendChild(li);
};