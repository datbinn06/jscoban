function tinhtien(){
    var hocphi=document.getElementById('hocphi');
    var soluong=document.getElementById('soluong');
    var veguixe=document.getElementById('veguixe');
    document.getElementById('thanhtien').value= Number(hocphi.value) * Number(soluong.value)+Number(veguixe.value);
}
function khoahoc(){
    var khoahoc=document.getElementById('loaihang').value;
    var hocphi=document.getElementById('hocphi');

    if(khoahoc==="Dev C"){
        hocphi.value=7000;
    }else if(khoahoc==="JS"){
        hocphi.value=5000;
    }else{
        hocphi.value=0;
    }
    tinhtien();
}
function diadiem() {
      const hth = document.getElementsByName("hth");
      const veguixe = document.getElementById("veguixe");

      if (hth[0].checked) {
        veguixe.value = 3000;
      } else {
        veguixe.value = 0;
      }

      tinhtien();
    }
function dangky(){
    let nameRang = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    var name=document.getElementById('name')
    if(name.value.trim()===""){
        alert("Nhap Ho va Ten");
        return false;
    }else if(!nameRang.test(name.value)){
        alert("Ten gom chu hoa , chu thuong , toi thieu 6 ky tu");
        return false;
    }

    let emailRang = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  

    var email=document.getElementById('email')
    if(email.value.trim()===""){
        alert("Nhap email");
        return false;
    }else if(!emailRang.test(email.value)){
        alert("Email khong hop le");
        return false;
    }

    let passRang = /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

    var password=document.getElementById("password");
    if(password.value.trim()===""){
        alert("Nhap mat khau");
        return false;
    }else if(!passRang.test(password.value)){
        alert("Mat khau khong hop le");
        return false;
    }

    var repass=document.getElementById('repass');
    if(repass.value.trim()==""){
        alert("Nhap lai mat khau");
        return false;
    }else if (repass.value!==password.value){
        alert("Mat khau cu khong khop");
        return false;
    }
    let telRang=/^(03|09|08)\d{8}$/;
    
    var tel=document.getElementById("sdt");
    if(tel.value.trim()===""){
        alert("Nhap so dien thoai");
        return false;
    }else if(!telRang.test(tel.value)){
        alert("So dien thoai khong hop le");
        return false;
    }

    var khoahoc=document.getElementById("loaihang");
    if(khoahoc.value==="chonkhoa"){
        alert("Chon khoa hoc");
        return false;
    }

    var soluong=document.getElementById("soluong");
    if(soluong.value.trim()===""){
        alert("Nhap so luong");
        return false;
    }else if (parseFloat(soluong.value)<=0){
        alert("Nhap so > 0");
        return false;
    }

    var hth=document.getElementsByName("hth");
    if(!hth[0].checked && !hth[1].checked){
        alert("Chon hinh thuc hoc");
        return false;
    }
    alert('bạn đã đặt hàng thành công')
   return true;
}