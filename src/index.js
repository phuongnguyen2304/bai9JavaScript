let employeeCode = prompt("Nhập mã nhân viên: ");
if (employeeCode === null || employeeCode.trim() === ""){
    alert("Truy cập bị từ chối");
}else {
    let check = confirm(
        "Bạn có chắc chắn muốn sử dụng mã" + employeeCode + "để đăng nhập không?"

);
    if (check) {
        alert("Truy cập thành công");
    }else {
        alert("Huỷ đăng nhập");
    }
}