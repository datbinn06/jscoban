// //cấu trức điều khiển
// var x=18
// if(x<18){
//     console.log('khong yeu')
// }else{
//     console.log('yeu')
// }
// let age =18;
// var x=age<18 ? 'khong yeu ' : 'yêu'
// console.log(x); 

// let activity='an com'
// switch (activity) {
//     case 'Get up':
//         console.log("day luc 6h30")
//         break;

//     case 'have luch':
//         console.log("an luc 11h30")
//         break;
    
//     case 'good night':
//     console.log("ngu luc 10h30")
//     break;

//     default:
//         console.log('khong co hoat dong nao');
//         break;
// 

var a=prompt('nhap a : ');
a=Number(a);
var b=prompt('nhâp b : ');
b=Number(b);
var o=prompt('nhap toan tu : ');

do{
    if(isNaN(a)||isNaN(b))
        alert("a hoặc b không phải là số "); 
}while(isNaN(a)||isNaN(b))


var c;         
switch (o) {
    case "+":
        c=a+b;
        alert('Kết quả:'+ c);
        break;

    case "-":
        c=a-b;
        alert('Kết quả:'+ c);
        break;

    case "*":
        c=a*b;
        alert('Kết quả:'+ c);
        break;

    case "/":
        c=a/b;
        alert('Kết quả:'+ c);
        break;

    default:
         alert('khong co hoat dong nao');
        break;
}
