// vòng for
// for (var i=1;i<=10;i++){
//     console.log(i);
// }

//for và mảng
// var arr=['dat','thanh','nguyen']
// for(var i=0;i<3;i++){
//     console.log(arr[i])
// }


//for in
// var sothich=['an','ngu','nghi'];
// for (var key in sothich){
//     console.log(sothich[key])
// }

//for of 
// var sothich=['ăn','ngu','nghi'];
// for (var value of sothich){
//     console.log(value)
// }

//while
// var i=0;
// while(i<10){
//     i++;
//     console.log(i);
// }

//do while
// do{
//     i++;
//     console.log(i)
// }while(i>10);

//bài tập
// var i=0;
// var qiuz=false;
// do{
//     i++;
//     console.log('lam lai '+i)
//     if(true){
//         qiuz=true;
//     }
// }
// while(!qiuz && i<3)


//funcion
// function xinchap(params) {
//     let you=prompt('nhap ten ban : ')
//     alert('ten toi la : '+you)
// }
// xinchap();

//hàm có tham số
// function sum(a , b) {
//     console.log(a+b);
// }
// sum(2,3);

//hàm trả về kết quả
// function sum(a,b){
//     return a + '' + b ;
// }
// const x='dat';
// const y=' bu 100m';
// let z=sum(x,y);
// console.log(z);


//hàm confirm
// function xacnhan(traloi) {
//     var ketqua="";
//     if(traloi){
//         ketqua='tuyet voi'
//     }else{
//         ketqua='hen gap lai '
//     }
//     return ketqua;

// }
var traloi = confirm('ban co di chs khong ');
var thongbao = traloi ? 'tuyet voi' : 'hen gap lai';
alert(thongbao);
