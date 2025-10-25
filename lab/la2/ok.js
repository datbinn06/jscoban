//bai 1

var a=prompt('nhap Thang : ');
a=Number(a);
var b =prompt('Nhap Nam : ');
b=Number(b);

if( a==1||a==3||a==5||a==7||a==8||a==10||a==11){
    console.log('31 ngay')
}else if (a==4||a==6||a==9||a==11) {
    console.log('30 ngay')
} else {
    if(b%4==0&&b!=100){
        console.log(' 29 ngay')
    }else{
        console.log('28 ngay')
    }
}

///bai2
while (true) { 
    var input = prompt('Nhập một số nguyên từ 0 đến 99:');

  
    if (input === null) {
        console.log("Bạn đã thoát khỏi trò chơi!");
        break;
    }

    var x = parseInt(input);

    if (isNaN(x) || x < 0 || x > 99) {
        console.log(' Vui lòng nhập một số nguyên hợp lệ từ 0 đến 99.');
        continue; 
    } 

    //
    var randomX = Math.floor(Math.random() * 100);

   
    if (x === randomX) {
        console.log(`🎉 Chúc mừng! Số bạn nhập vào: ${x} trùng với số máy tính sinh ra: ${randomX}.`);
        break; 
    } else {
        console.log(` Số bạn nhập vào: ${x} không trùng với số máy tính sinh ra: ${randomX}.`);
        var tiepTuc = confirm("Bạn có muốn thử lại không?");
        if (!tiepTuc) {
            console.log("Cảm ơn bạn đã chơi. Hẹn gặp lại!");
            break;
        }
    }
}

//bai4
class SinhVien {
    constructor(masv, hoten, diem) {
        this.masv = masv;
        this.hoten = hoten;
        this.diem = diem;
    }
    nhap(){
        this.masv =prompt("Nhap msv");
        this.hoten =prompt("ho va ten");
        this.diem = parseFloat(prompt("Nhap diem sv"));
    }

    xeploai() {
        if (this.diem >= 9) return "Xuất sắc";
        else if (this.diem >= 8) return "Giỏi";
        else if (this.diem >= 6.5) return "Khá";
        else if (this.diem >= 5) return "Trung bình";
        else return "Yếu kém";
    }

    inTTSV() {
        console.log(`Mã SV: ${this.masv}`);
        console.log(`Họ tên: ${this.hoten}`);
        console.log(`Điểm: ${this.diem}`);
        console.log(`Xếp loại: ${this.xeploai()}`);
        console.log('-----------------------------');
    }
}

let sv1 = new SinhVien();
let sv2 = new SinhVien();

sv1.nhap();
sv2.nhap();
console.log('thong tin sv 1 : ');
sv1.inTTSV();
console.log('thong tin sv 2 : ');
sv2.inTTSV();



    

