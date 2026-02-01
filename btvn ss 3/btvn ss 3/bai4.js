var vungHienThi = document.getElementById("ketQua");
var tongKiemKe = 0;
var soSachMat = 0;
var soSachHetHang = 0;
var soSachTonNhieu = 0;
var soSachTonBinhThuong = 0;

while (true) {
    var tiepTuc = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
    
    if (tiepTuc === null || tiepTuc.toLowerCase() === "không") {
        break;
    }

    if (tiepTuc.toLowerCase() === "có") {
        var maSach;
        while (true) {
            maSach = prompt("Nhập mã sách (không được để trống):");
            if (maSach !== null && maSach.trim() !== "") break;
            alert("Mã sách không được để trống!");
        }

        var tenSach = prompt("Nhập tên sách:");
        
        var soLuongThucTe;
        while (true) {
            soLuongThucTe = parseInt(prompt("Số lượng thực tế đang có (>= 0):"));
            if (!isNaN(soLuongThucTe) && soLuongThucTe >= 0) break;
            alert("Vui lòng nhập số nguyên >= 0");
        }

        var tinhTrang;
        while (true) {
            tinhTrang = parseInt(prompt("Tình trạng sách (1 - Bình thường, 2 - Mất):"));
            if (tinhTrang === 1 || tinhTrang === 2) break;
            alert("Chỉ nhập 1 hoặc 2");
        }

        var phanLoai = "";
        if (tinhTrang === 2) {
            phanLoai = "Sách mất";
            soSachMat++;
        } else if (tinhTrang === 1 && soLuongThucTe === 0) {
            phanLoai = "Sách hết (vẫn còn trong hệ thống)";
            soSachHetHang++;
        } else if (tinhTrang === 1 && soLuongThucTe >= 10) {
            phanLoai = "Sách tồn kho nhiều";
            soSachTonNhieu++;
        } else if (tinhTrang === 1 && soLuongThucTe >= 1 && soLuongThucTe <= 9) {
            phanLoai = "Sách tồn kho bình thường";
            soSachTonBinhThuong++;
        }

        tongKiemKe++;

        vungHienThi.innerHTML += "<p><strong>Mã: " + maSach + "</strong> - " + tenSach + "<br>";
        vungHienThi.innerHTML += "Số lượng: " + soLuongThucTe + " | Phân loại: " + phanLoai + "</p>";
        vungHienThi.innerHTML += "<hr>";
    }
}

vungHienThi.innerHTML += "<h3>BÁO CÁO TỔNG HỢP:</h3>";
vungHienThi.innerHTML += "Tổng số sách đã kiểm kê: " + tongKiemKe + " cuốn<br>";
vungHienThi.innerHTML += "Số sách mất: " + soSachMat + " cuốn<br>";
vungHienThi.innerHTML += "Số sách hết hàng: " + soSachHetHang + " cuốn<br>";
vungHienThi.innerHTML += "Số sách tồn kho nhiều: " + soSachTonNhieu + " cuốn<br>";
vungHienThi.innerHTML += "Số sách tồn kho bình thường: " + soSachTonBinhThuong + " cuốn";