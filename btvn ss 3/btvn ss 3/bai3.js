var vungHienThi = document.getElementById("ketQua");
var thanhCong = 0;
var thatBai = 0;
while (true) {
    var tiepTuc = prompt("Có yêu cầu gia hạn mới không? (có/không)").toLowerCase();

    if (tiepTuc === "không") {
        break;
    }
    if (tiepTuc === "có") {
        var tenDocGia = prompt("Tên bạn đọc:");
        var tenSach = prompt("Tên sách:");
    
        var daMuon;
        while (true) {
            daMuon = parseInt(prompt("Số ngày đã mượn hiện tại (>= 1):"));
            if (!isNaN(daMuon) && daMuon >= 1) break;
            alert(" nhập số nguyên >= 1");
        }
        var muonThem;
        while (true) {
            muonThem = parseInt(prompt("Số ngày muốn gia hạn thêm (>= 1):"));
            if (!isNaN(muonThem) && muonThem >= 1) break;
            alert(" nhập số nguyên >= 1");
        }
        var tongNgay = daMuon + muonThem;
        vungHienThi.innerHTML += "<p>Bạn đọc: " + tenDocGia + " - Sách: " + tenSach + "<br>";

        if (tongNgay > 60) {
            vungHienThi.innerHTML += " Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa</p>";
            thatBai++;
        } else if (daMuon > 45) {
            vungHienThi.innerHTML += " Không được gia hạn: Đã mượn quá lâu (>45 ngày)</p>";
            thatBai++;
        } else {
            vungHienThi.innerHTML += " Gia hạn thành công</p>";
            thanhCong++;
        }
        
        vungHienThi.innerHTML += "<hr>";
    }
}
vungHienThi.innerHTML += "<h3>THỐNG KÊ CA LÀM VIỆC:</h3>";
vungHienThi.innerHTML += "Số lần gia hạn thành công: " + thanhCong + "<br>";
vungHienThi.innerHTML += "Số lần gia hạn không thành công: " + thatBai;