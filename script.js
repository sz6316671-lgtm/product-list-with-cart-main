let cartitem= document.getElementById("totalitem");
let count=0;
let cart={};
let confirmButton=document.getElementById("confirmorder");

function addcart(button){
    let parent=button.parentNode;
    count++;
    cartitem.textContent=count;
    let price=parent.querySelector(".price");
  let itemname=parent.querySelector(".itemname");
  
  let itemlist=document.querySelector(".itemlist");
  itemlist.style.display="none";
  let bill=document.querySelector(".bill");
  bill.style.display="flex";
  bill.style.flexDirection="column";
  writemenu(button,bill,itemname,price);
    
}
let totalprice=0;
let displayprice=document.createElement("p");
displayprice.id="totalprice";

let showitems=document.createElement("p");
showitems.classList.add("itemshow")
displayprice.style.display="block";
function writemenu(button,bill,itemname,price){
  let priceValue = parseFloat(price.innerText.replace("$", ""));
  totalprice=totalprice+priceValue;
  console.log(totalprice);
  let itemkey=itemname.innerText;
  if(!cart[itemkey]){
    cart[itemkey]= { quantity: 1, price: priceValue };
  }
 else{
  cart[itemkey].quantity++;
 }
  bill.appendChild(showitems);
  let itemno=1;
  showitems.innerHTML = "";
  for (let key in cart) {
      showitems.innerHTML += `${itemno}.${key} x${cart[key].quantity} - $${(cart[key].price * cart[key].quantity)} <br>`;
      itemno++;
  }
 
  bill.appendChild(displayprice);
  displayprice.textContent="Total price" + " : " + totalprice;
  bill.appendChild(confirmButton);
}

let confirmOrderbtn=document.getElementById("confirmorder")
let orderShowMenu=document.getElementById("ordershowmenu")
let orderShow=document.querySelector(".ordershow")
console.log(confirmOrderbtn)
confirmOrderbtn.addEventListener("click",function(){
console.log(cart)
let itemno=1;
  orderShowMenu.innerHTML = "";
  for (let key in cart) {
      orderShowMenu.innerHTML += `${itemno}.${key} x${cart[key].quantity} - $${(cart[key].price * cart[key].quantity)} <br>`;
      itemno++;
  }
  orderShow.style.display="flex";
  document.body.style.backgroundColor = "rgba(0, 0, 0, 0.5)";

 
})