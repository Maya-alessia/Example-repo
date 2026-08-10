let groceryItems = ["pasta","chicken", "cheese", "ham"]
function displayItems(groceryItems) {
  
  let list = document.getElementById("itemList");
  
  //resets UI before re-render
  list.innerHTML = "";
  
  groceryItems.forEach((item, index)=> {
   let li = document.createElement("li");
    li.textContent = item;
    
    //Delete control tied to array index
    let span = document.createElement("span");
    span.className = "close";
    span.textContent = "\u00D7"
    
    span.dataset.index = index;
    
    li.appendChild(span);
    list.appendChild(li);
  });
  deleteItem();
  }
  displayItems(groceryItems);

function setDefaultChecked(){
  let listItems = document.querySelectorAll("li");
  listItems.forEach(li => {
  if (li.textContent === "cheese" || li.textContent === "ham") {
    li.classList.add("bought");
    
 console.log("Checked: " + li.textContent);
}
})
}
setDefaultChecked()

function addItem(){
  let input = document.getElementById("itemInput");
  let value = input.value.trim();
  
  if (value === ""){
    alert("Please insert an item");
  }
  else{
    groceryItems.push(value);
  }
  input.value = "";
  displayItems(groceryItems);
}

function deleteItem() {
  
  let closeButtons = document.querySelectorAll(".close");
  closeButtons.forEach(button =>{
    button.onclick = function (){
      let index = this.dataset.index;

 groceryItems.splice(index, 1);
  displayItems(groceryItems);
    }
  }
  )
}

document.getElementById("itemList").addEventListener("click", function(e) {
  if (e.target.tagName === "LI"){
    e.target.classList.toggle("checked");
  }
});

//Allows the entered key to trigger an action.
document.getElementById("itemInput").addEventListener("keyup", function(e) {
  if (e.key === "Enter"){
    document.getElementById("addButton").click();
  }
  })
  //Ensures default state to persist after.
   setDefaultChecked();