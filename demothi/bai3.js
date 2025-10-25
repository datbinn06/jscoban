function dathang(){
    nameRang = /^(?=.*[a-zA-Z])(?=.*\d).+$/;

    var kh = document.getElementById("name");
    if(kh.value.trim() == ""){
        alert("Không để trống tên khách hàng");
        return false;
    } else if(!nameRang.test(kh.value)){
        alert("Tên phải bao gồm chữ thường + số");
        return false;
    }

    sdtRang = /^(03|08|09)\d{8}$/;
    var sdt = document.getElementById("tel");
    if(sdt.value.trim() == ""){
        alert('Nhập số điện thoại');
        return false;
    } else if(!sdtRang.test(sdt.value)){
        alert('Số điện thoại không hợp lệ');
        return false;
    }

    var dc = document.getElementById('diachi');
    if(dc.value.trim() == ""){
        alert('Nhập địa chỉ');
        return false;
    } else if(!nameRang.test(dc.value)){
        alert('Địa chỉ phải bao gồm chữ và số');
        return false;
    }

    var gh = document.getElementsByName("gh");
    if(!gh[0].checked && !gh[1].checked){
        alert('Chọn nơi giao hàng');
        return false;
    }

    alert("Bạn đã đặt hàng thành công");
    return true;
}

// Các biến toàn cục
var dg = document.getElementsByClassName("dongia");
var sl = document.getElementsByName("soluong");
var tt = document.getElementsByClassName("thanhtien");
var sz = document.getElementsByTagName("select");
var noi = document.getElementsByName("gh");
var pvc = 0;
var tinhtien = 0;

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
    var tinhtien = 0;
    for(let j=0;j<tt.length;j++){
        tinhtien+=Number(tt[j].value);
    }
    document.getElementById("tongtien").value=tinhtien+pvc;
}

// Khi trang load xong
window.onload = function(){
    for(let j = 0; j < dg.length; j++){
        sl[j].onchange = function(){
            tinhthanhtien(j);
        }

        sz[j].onchange = function(){
            tinhthanhtien(j);
        }
        tinhthanhtien(j);
    }
}
