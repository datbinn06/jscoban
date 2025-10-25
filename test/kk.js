var dg=document.getElementsByClassName("dongia");
var sl=document.getElementsByClassName("soluong");
var tt=document.getElementsByClassName("thanhtien");
var sz=document.getElementsByName("size");
var pvc=0;
var tong=0;

function diadiem(){
    var noi=document.getElementsByName("gh");
    if(noi[0].checked){
        pvc=0;
    }
    if(noi[1].checked){
        pvc=3000;
    }
    tinhtongtien();
}
function tinhthanhtien(i){
    var dongia=Number(dg[i].value);
    var soluong=Number(sl[i].value);
    var size=Number(sz[i].value);

    tt[i].value=Number(dongia+size)*soluong;
    tinhtongtien();
}
function tinhtongtien(){
    var tong=0;
    for(let j=0;j<tt.length;j++){
        tong+=Number(tt[j].value);
    }
    document.getElementById("tongtien").value=tong+pvc;
}
window.onload=function(){
    for(let j=0;j<dg.length;j++){
        sl[j].onchange=function(){
            tinhthanhtien(j);
        }
        sz[j].onchange=function(){
            tinhthanhtien(j);
        }
        tinhthanhtien(j);
    }

}




function dathang(){
    var kh=document.getElementById("name");
   let nameRengex=/^(?=.*[a-z])(?=.*[A-Z]).{6,}/;

    let isValid=true;

    if(kh.value.trim()==""){
        kh.style.backgroundColor=" red";
        document.getElementById("erro-name").innerText="Khong duoc de trong";
        isValid=false;
    }else if (!nameRengex.test(kh.value)){
        kh.style.backgroundColor="red";
        document.getElementById("erro-name").innerText="Nhap chu hoa chu thuong";
        isValid=false;
    }else{
        kh.style.backgroundColor="white";
        document.getElementById("erro-name").innerText="";

    }
    var sdt=document.getElementById("tel");
    let telRengex=/^(03|08|09)\d{8}$/;

    if(sdt.value.trim()==""){
        sdt.style.backgroundColor="red";
        document.getElementById("erro-tel").innerText="Nhap so dien thoai";
        isValid=false;
    }else if(!telRengex.test(sdt.value)){
        sdt.style.backgroundColor="red";
        document.getElementById("erro-tel").innerText="So dien thoai khong hop le";
        isValid=false;
    }else{
        sdt.style.backgroundColor="white";
        document.getElementById("erro-tel").innerText="";
    }

    var dc=document.getElementById("diachi");
   let dcRengex=/^(?=.*[a-z])(?=.*[A-Z]).{6,}/;

   if(dc.value.trim()==""){
    dc.style.backgroundColor="red";
    document.getElementById("erro-diachi").innerText="Khong duoc de trong";
    isValid=false;
}else if (!dcRengex.test(dc.value)){
    dc.style.backgroundColor="red";
    document.getElementById("erro-diachi").innerText="Nhap chu hoa chu thuong";
    isValid=false;
}else{
    dc.style.backgroundColor="white";
    document.getElementById("erro-diachi").innerText="";
}

var bthg=document.getElementById("bth");
var hht=document.getElementById("ht");
if(!bthg.checked && !hht.checked){
    document.getElementById("erro-gh").innerText="Chon hinh thuc giao hang";
    isValid=false;
}

if(isValid){
    alert("Ban da dat hang thanh cong");
}
    return isValid;

}