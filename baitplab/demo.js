// // bai 1
// var n = prompt('Nhap so n :');{
//     n = Number(n);
//     if (isNaN(n) || n <= 0){
//         console.log('Vui long nhap lai :');
//     } else {
//         if (n % 2 === 0){
//             console.log(`${n} la so chan.`);
//         } else {
//             console.log(`${n} la so le.`);
//         }
//     }
// };
// // bai 2
// var a = parseFloat(prompt('Nhập cạnh a:'));
// var b = parseFloat(prompt('Nhập cạnh b:'));
// var c = parseFloat(prompt('Nhập cạnh c:'));
// if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) {
//     console.log('Các cạnh không hợp lệ để tạo thành một tam giác.');
// } else {
//     var s = (a + b + c) / 2; 
//     var area = Math.sqrt(s * (s - a) * (s - b) * (s - c)); 
//     console.log(`Diện tích của tam giác là: ${area.toFixed(2)}`);
// }

// // bai 3 
// var x = parseInt(prompt('Nhập một số nguyên từ 0 đến 99:'));
// if (isNaN(x) || x < 0 || x > 99) {
//     console.log('Vui lòng nhập một số nguyên hợp lệ từ 0 đến 99.');
// } else { 
//     var randomX = Math.floor(Math.random() * 100);
//     if (x === randomX) {
//         console.log(`Số bạn nhập vào: ${x} trùng với số máy tính sinh ra: ${randomX}.`);
//     } else {
//         console.log(`Số bạn nhập vào: ${x} không trùng với số máy tính sinh ra: ${randomX}.`);
//     }
// }

// bai 4 
var x = parseInt(prompt('Nhap so'));
if(isNaN(x) || x <0){
    console.log('Nhap so hop le');
}else{
    var sqrtx = Math.sqrt(x);
    if(sqrtx === Math.floor(sqrtx)){
        console.log(`${x} la so chinh phuong`);
    }else{
        console.log(`${x} k p la so chinh phuong`);
    }
}
// bai 5
// var a = parseFloat(prompt('Nhập hệ số a:'));
// var b = parseFloat(prompt('Nhập hệ số b:'));
// var c = parseFloat(prompt('Nhập hệ số c:'));

// if (isNaN(a) || isNaN(b) || isNaN(c)) {
//     console.log('Vui lòng nhập các hệ số hợp lệ.');
// } else if (a === 0) {
//     console.log('Hệ số a phải khác 0.');
// } else {
//     var delta = Math.pow(b, 2) - 4 * a * c;
//     if (delta < 0) {
//         console.log('Phương trình vô nghiệm.');
//     } else if (delta === 0) {
//         var x = -b / (2 * a);
//         console.log(`Phương trình có nghiệm kép: x = ${x}`);
//     } else {
//         var x1 = (-b + Math.sqrt(delta)) / (2 * a);
//         var x2 = (-b - Math.sqrt(delta)) / (2 * a);
//         console.log(`Phương trình có hai nghiệm phân biệt: x1 = ${x1}, x2 = ${x2}`);
//     }
// }