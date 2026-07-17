// dữ liệu api trả về (bao gồm dữ liệu đúng và dữ liệu lỗi)
const sensorData = [
    {id: "S1", temp: 32.5, humidity: 80},
    {id: "S2", temp: null, humidity: 90},
    {id: "S3", temp: 35.1, humidity: 75},
    {id: "S4", temp: 40.2},
    "Tôi là hacker, tôi gửi chuỗi thay vì object",
    {id: "S5", temp: 28.0, humidity: 60},
    // dữ liệu dùng để kiểm thử
    {id: "S6", temp: -100, humidity: 70},
    {id: "S7", temp: 150, humidity: 60},
    {id: "S8", temp: "Ba mươi", humidity: 80},
    null,
    undefined,
    {},
    {id: "S9", temp: 30.6, humidity: 85}
];

function processWeatherData(dataList) {
    console.log("====================================");
    console.log("BẮT ĐẦU XỬ LÝ DỮ LIỆU");
    console.log("====================================");
    // duyệt lần lượt từng carm biến
    dataList.forEach(sensor => {
        let sensorId = "không xác định";
        // Đặt try...catch bên trong vòng lặp để nếu 1 cảm biến
        // bị lỗi thì các cảm biến còn lại vẫn tiếp tục xử lý.
        try {
            // Kiểm tra dữ liệu có phải Object hay không.
            // Nếu là String, Number, null, undefined...
            // thì chủ động ném lỗi.
            if (typeof sensor !== "object" || sensor === null) {
                throw new Error("Dữ liệu không phải object");
            }
            // Lấy ID của cảm biến để phục vụ việc ghi log
            sensorId = sensor.id || "không có ID";
            // VALIDATION 2
            // Kiểm tra cảm biến có thuộc tính temp hay không.
            if (!("temp" in sensor)) {
                throw new Error("thiếu trường temp");
            }
            // VALIDATION 3
            // Kiểm tra temp có phải Number.
            // Tránh lỗi khi gọi toFixed().
            if (typeof sensor.temp !== "number") {
                throw new Error("Temp không phải number");
            }
            // VALIDATION 4
            // Kiểm tra trường humidity.
            // Nếu thiếu chỉ cảnh báo, không dừng chương trình.
            if (!("humidity" in sensor)) {
                console.warn("cảm biến", sensorId, "thiếu humidity");
            }
            // VALIDATION 5
            // Kiểm tra dữ liệu nghiệp vụ.
            // Nhiệt độ phải nằm trong khoảng -50 đến 100.
            // Nếu vượt ngưỡng sẽ chủ động throw Error.
            if (sensor.temp > 100 || sensor.temp < -50) {
                throw new Error("Nhiệt độ vượt ngưỡng cho phép");
            }
            // Định dạng nhiệt độ với 1 chữ số sau dấu phẩy
            let formattedTemp = sensor.temp.toFixed(1);
            // Hiển thị dữ liệu hợp lệ
            console.log("cảm biến", sensorId, "- Nhiệt độ:", formattedTemp + "°C", "- Độ ẩm:", sensor.humidity);
            // ERROR HANDLING
            // Bắt tất cả lỗi phát sinh trong quá trình xử lý
            // và ghi log để chương trình không bị crash.
        } catch (error) {
            console.error("LỖI ->", sensorId, "|", error.message);
            // FINALLY
            // Khối finally luôn được thực thi dù thành công
            // hay xảy ra lỗi.
            // Dùng để ghi log đã xử lý xong cảm biến.
        } finally {
            console.log("Đã quét qua cảm biến:", sensorId);
            console.log("--------------------------------");

        }

    });
    console.log("====================================");
    console.log("HOÀN THÀNH XỬ LÝ DỮ LIỆU");
    console.log("====================================");

}
// Gọi hàm xử lý dữ liệu
processWeatherData(sensorData);
