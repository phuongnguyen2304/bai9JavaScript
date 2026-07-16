// giả lập tác vụ nặng
for (let i = 0; i < 1000000000; i++){
    // không làm gì
}
// hỏi tên người chơi
let playerName = prompt("Chào mừng bạn đến với HeroQuest! Nhập tên của bạn:");
//kiểm tra người dùng bấm cancel
if (playerName === null) {
    alert("Bạn đã huỷ nhập tên! Không thể tiếp tục");
}
else if (playerName.trim() === ""){
    //Kiểm tra chuỗi rỗng hoặc chỉ nhập khoảng trắng
    alert("Tên không được để trống");
}
else {
    alert("Chào" + playerName);
    //hỏi xác nhận đủ 18 tuổi chưa
    let isAdult = confirm("Bạn đã đủ 18 tuổi chưa?");
    if (isAdult == true){
        alert("Chúc bạn chơi game vui vẻ!");
    }else {
        alert("Bạn chưa đủ tuổi, nhưng thôi cứ vào đi!");
    }
}