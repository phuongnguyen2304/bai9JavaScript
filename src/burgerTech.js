// DOM
let orderForm = document.getElementById("orderForm");
let foodName = document.getElementById("foodName");
let foodPrice = document.getElementById("foodPrice");
let cartList = document.getElementById("cartList");
let totalPrice = document.getElementById("totalPrice");
let checkoutBtn = document.getElementById("checkoutBtn");
let total = 0;
// form event
orderForm.addEventListener("submit", function (e){
    e.preventDefault();
    let name = foodName.value.trim();
    let price = Number(foodPrice.value);
    total += price;
    totalPrice.textContent = total;
    let li = document.createElement("li");
    li.innerHTML =
        "<span>"
        + name
        + " - "
        + price
        + " VNĐ</span>"
        +
        "<button class='deleteBtn'>Xóa</button>";
    li.dataset.price = price;
    cartList.appendChild(li);
    orderForm.reset();
});
// event delegation
// click xoá
cartList.addEventListener("click", function (e){
    if (e.target.classList.contains("deleteBtn")){
        let li = e.target.parentElement;
        let price = Number(li.dataset.price);
        total -= price;
        totalPrice.textContent = total;
        li.remove();
    }

});

// hover
cartList.addEventListener("mouseover", function (e){
    let li = e.target.closest("li");
    if (li) {
        li.classList.add("hoverItem");
    }

});
cartList.addEventListener("mouseout", function (e){
    let li = e.target.closest("li");
    if (li){
        li.classList.remove("hoverItem");
    }

});
// thanh toán
checkoutBtn.addEventListener("click", ThanhToan);
function ThanhToan() {
    if (total==0){
        alert("Giỏ hàng đang trống");
        return;
    }
    alert("Thanh toán thành công");
}
//keyboard event
document.addEventListener("keydown", function (e){
    if (e.key=="Enter"){
        e.preventDefault();
        ThanhToan();
    }
    if (e.key=="Escape") {
        cartList.innerHTML="";
        total = 0;
        totalPrice.textContent = 0;
        alert("Đã xoá toàn bộ giỏ hàng");
    }

});
