var n = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
var vungHienThi = document.getElementById("ketQua");
if (isNaN(n) || n <= 0) {
    vungHienThi.innerHTML = "Số lượt mượn không hợp lệ. Vui lòng nhấn F5 để thử lại.";
} else {
    for (var i = 1; i <= n; i++) {
        var tenNguoi = prompt("Lượt " + i + ": Nhập tên người mượn:");
        var tenSach = prompt("Lượt " + i + ": Nhập tên sách:");
        var soNgay = parseInt(prompt("Lượt " + i + ": Nhập số ngày mượn (1-30):"));
        vungHienThi.innerHTML += "<p><strong>Lượt " + i + ":</strong> " + tenNguoi + " - Sách: " + tenSach + "<br>";
        if (soNgay > 14) {
            vungHienThi.innerHTML += " Thời gian mượn vượt quy định (tối đa 14 ngày)</p>";
        } else {
            vungHienThi.innerHTML += "Mượn thành công</p>";
        vungHienThi.innerHTML += "<hr>"; 
    }
    vungHienThi.innerHTML += "<h3>TỔNG SỐ LƯỢT MƯỢN TRONG NGÀY: " + n + "</h3>";
}