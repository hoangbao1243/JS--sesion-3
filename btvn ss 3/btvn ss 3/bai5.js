var hienThi = document.getElementById("baoCao");
var tongYeuCau = 0;
var thanhCong = 0;
var tuChoi = 0;
var choXetDuyet = 0;

while (true) {
    var tiepTuc = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

    if (tiepTuc === null || tiepTuc.toLowerCase() === "không") {
        break;
    }
    if (tiepTuc.toLowerCase() === "có") {
        var tenBanDoc = prompt("Tên bạn đọc:");
        var maSach = prompt("Mã sách:");
        var tenSach = prompt("Tên sách:");
        var ngayCho;
     while (true) {
            ngayCho = parseInt(prompt("Số ngày dự kiến chờ (>= 1):"));
            if (!isNaN(ngayCho) && ngayCho >= 1) break;
         alert("Vui lòng nhập số nguyên dương!");
        }
        var mucUuTien;
        while (true) {
         mucUuTien = parseInt(prompt("Mức ưu tiên (1: Sinh viên, 2: Giảng viên, 3: Đặc cách):"));
            if (mucUuTien === 1 || mucUuTien === 2 || mucUuTien === 3) break;
            alert("Vui lòng chỉ nhập 1, 2 hoặc 3!");
        }
        tongYeuCau++;

      if (ngayCho > 45) {
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
         hienThi.innerHTML += "<p> " + tenBanDoc + " - " + tenSach + ": Từ chối (Chờ > 45 ngày)</p>";
            tuChoi++;
        } 
    else if (mucUuTien === 3) {
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            hienThi.innerHTML += "<p> " +tenBanDoc + " - " + tenSach + ": Thành công (Đặc cách)</p>";
          thanhCong++;
        } 
      else if (mucUuTien === 2 && ngayCho <= 30) {
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
         hienThi.innerHTML += "<p> " + tenBanDoc + " - " + tenSach + ": Thành công (Giảng viên)</p>";
            thanhCong++;
        } 
        else if (mucUuTien ===  && ngayCho <= 21) {
            console.log("Đặt trước thành công");
            hienThi.innerHTML += "<p>" + tenBanDoc+ " - " + tenSach + ": Thành công (Sinh viên)</p>";
            thanhCong++;
        } 
        else {
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
            hienThi.innerHTML += "<p> " + tenBanDoc + "-" + tenSach + ": Chờ xét duyệt thêm</p>";
            choXetDuyet++;
        }
    
        hienThi.innerHTML += "<hr>";
    }
}
hienThi.innerHTML += "<h3>BÁO CÁO TỔNG HỢP CA LÀM VIỆC:</h3>";
hienThi.innerHTML += "Tổng số yêu cầu đã xử lý: " + tongYeuCau + "<br>";
hienThi.innerHTML += "Số yêu cầu được đặt trước thành công: " + thanhCong + "<br>";
hienThi.innerHTML += "Số yêu cầu bị từ chối: " + tuChoi + "<br>";
hienThi.innerHTML += "Số yêu cầu chờ xét duyệt: " + choXetDuyet;