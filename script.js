// document.body.addEventListener("click", function(e) {
//     console.log("Clicked", e.target);
// });

// parent element
// document.getElementById("menu").addEventListener("click", function(e) {
//     // check click li per hua ya nhi
//     if (e.target.tagName === "LI") {
//         document.getElementById("output").innerText =
//         "You Clicked: " + e.target.innerText;
//       console.log("Clicked item:", e.target.innerText); 
//     }
// });

document.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    console.log(li.innerText);
  });
});
