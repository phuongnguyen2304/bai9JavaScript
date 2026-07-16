// Mảng nhân viên
let employees = [
    {
        id : 1,
        name : "Nguyễn Văn A",
        salary :  10000000
    },
    {
        id: 2,
        name: "Trần Thị B",
        salary: 15000000
    }
    ];

// Lấy phần tử HTML
const employeeForm = document.querySelector("#employeeForm");
const empName = document.querySelector("#empName");
const empSalary = document.querySelector("#empSalary");
const employeeList = document.querySelector("#employeeList");
const totalSalary = document.querySelector("#totalSalary");
const searchInput = document.querySelector("#searchInput");

// Hiển thị danh sách
function renderEmployees(list) {
    if (list.length === 0) {
        employeeList.innerHTML = '<li class="employee-item empty">\n' +
            '            Không có nhân viên.\n' +
            '        </li>';
        totalSalary.textContent = "0";
        return;

    }
    employeeList.innerHTML = list.map(employee => {

        return `
        <li class="employee-item">

            <div>

                <strong>${employee.name}</strong>

                <br>

                ${employee.salary.toLocaleString()} VNĐ

            </div>

            <button
                class="delete-btn"
                onclick="deleteEmployee(${employee.id})">

                Xóa

            </button>

        </li>
        `;

    }).join("");
    calculateTotalSalary(list);

}
// tính tổng lương
function calculateTotalSalary(list) {
    const total = list.reduce((sum, employee) => {

        return sum + employee.salary;

    }, 0);

    totalSalary.textContent = total.toLocaleString();
}

// thêm nhân viên
employeeForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = empName.value.trim();
    const salary = Number(empSalary.value);
    if (name === "") {
        alert("Tên nhân viên không được để trống");
        return;
    }
    if (salary < 0 || isNaN(salary)) {
        alert("Lương phải lớn hơn hoặc bằng 0");
        return;
    }
    employees.push({
        id: Date.now(),
        name: name,
        salary: salary
        });

    renderEmployees(employees);
    employeeForm.reset();

});
// xoá nhân viên
function deleteEmployee(id) {
    employees = employees.filter(employee => employee.id !== id);
    renderEmployees(employees);
}
// tìm kiếm realtime
searchInput.addEventListener("input", function () {

    const keyword = this.value.trim().toLowerCase();

    const result = employees.filter(employee => {

        return employee.name
            .toLowerCase()
            .includes(keyword);

    });

    renderEmployees(result);

});


// Hiển thị lần đầu
renderEmployees(employees);

