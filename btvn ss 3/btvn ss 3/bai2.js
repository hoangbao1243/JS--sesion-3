var n = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));
var vungHienThi = document.getElementById("ketQua");
var tongSoLuotTra = 0;
var soLuotMuon = 0;
if (isNaN(n) || n <= 0) {
    vungHienThi.innerHTML = "Số lượt không hợp lệ";
} else {
    for (var i = 1; i <= n; i++) {
        var tenNguoi = prompt("Lượt " + i + ": Tên người trả:");
        var tenSach = prompt("Lượt " + i + ": Tên sách:");
        
        var soNgay;
        while (true) {
            soNgay = parseInt(prompt("Lượt " + i + ": Số ngày mượn thực tế (phải ≥ 1):"));
            if (!isNaN(soNgay) && soNgay >= 1) {
                break;
            }
            alert("Số ngày không hợp lệ! Vui lòng nhập lại.");
        }
        vungHienThi.innerHTML += "<p><strong>" + tenNguoi + "</strong> trả cuốn <i>" + tenSach + "</i> (" + soNgay + " ngày):<br>";
        if (soNgay <= 14) {
            vungHienThi.innerHTML += " Trả đúng hạn</p>";
        } else if (soNgay >= 15 && soNgay <= 21) {
            vungHienThi.innerHTML += "Trả muộn nhẹ - Phạt nhắc nhở</p>";
            soLuotMuon++;
        } else {
            vungHienThi.innerHTML += " Quá hạn nghiêm trọng - Cần ghi biên bản phạt</p>";
            soLuotMuon++;
        }
        tongSoLuotTra++;
        vungHienThi.innerHTML += "<hr>";
    }
    vungHienThi.innerHTML += "<h3>THỐNG KÊ:</h3>";
    vungHienThi.innerHTML += "Tổng số lượt trả: " + tongSoLuotTra + "<br>";
    vungHienThi.innerHTML += "Số lượt trả muộn: " + soLuotMuon;
}