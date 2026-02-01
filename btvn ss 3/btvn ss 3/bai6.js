var output = document.getElementById("ketQuaXuly");

var tongPhanHoi = 0;
var khieuNaiNghiemTrong = 0;
var khieuNaiTrungBinh = 0;
var khieuNaiNhe = 0;
var deXuatCaiThien = 0;
var phanHoiTichCuc = 0;

while (true) {
    var tiepTuc = prompt("Có khiếu nại/phản hồi
    if (tiepTuc.toLowerCase() === "có") {
        var tenBanDoc;
        while (true) {
            tenBanDoc = prompt("Tên bạn đọc (không được để trống):");
            if (tenBanDoc !== null && tenBanDoc.trim() !== "") break;
            alert("Vui lòng nhập tên bạn đọc!");
        }

        var maThe = prompt("Mã thẻ bạn đọc (nếu có):");

        var loaiPhanHoi;
        while (true) {
            loaiPhanHoi = parseInt(prompt("Loại phản hồi (1: Khiếu nại, 2: Đề xuất, 3: Tích cực):"));
            if (loaiPhanHoi === 1 || loaiPhanHoi === 2 || loaiPhanHoi === 3) break;
            alert("Chỉ nhập 1, 2 hoặc 3!");
        }
        var mucDo = 0;
        if (loaiPhanHoi === 1) {
            while (true) {
                mucDo = parseInt(prompt("Mức độ (1: Nhẹ, 2: Trung bình, 3: Nghiêm trọng):"));
                if (mucDo === 1 || mucDo === 2 || mucDo === 3) break;
                alert("Chỉ nhập 1, 2 hoặc 3 cho mức độ khiếu nại!");
            }
        }
        } 
        else if (loaiPhanHoi === 1 && mucDo === 1) {
            console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
            output.innerHTML += "Xử lý: Xử lý ngay tại quầy</p>";
            khieuNaiNhe++;
        } 
        else if (loaiPhanHoi === 2) {
            console.log("→  Đề xuất đã được ghi nhận");
            output.innerHTML += " Ghi nhận vào sổ ý kiến</p>";
            deXuatCaiThien++;
        } 
        else if (loaiPhanHoi === 3) {
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
            output.innerHTML += " Ghi nhận lời cảm ơn</p>";
            phanHoiTichCuc++;
        }

        output.innerHTML += "<hr>";
    }


output.innerHTML += "<h3>BÁO CÁO CHI TIẾT CA LÀM VIỆC:</h3>";
output.innerHTML += "Tổng số phản hồi/khiếu nại: " + tongPhanHoi + "<br>";
output.innerHTML += "Số khiếu nại nghiêm trọng (mức 3): " + khieuNaiNghiemTrong + "<br>";
output.innerHTML += "Số khiếu nại trung bình (mức 2): " + khieuNaiTrungBinh + "<br>";
output.innerHTML += "Số khiếu nại nhẹ (mức 1): " + khieuNaiNhe + "<br>";
output.innerHTML += "Số đề xuất cải thiện: " + deXuatCaiThien + "<br>";
output.innerHTML += "Số phản hồi tích cực: " + phanHoiTichCuc;