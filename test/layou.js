var pvc=0;
function thanhtien(){
    var dg=document.getElementById('dongia');
    var sl=document.getElementById('soluong');
    document.getElementById('tinhtien').value=(Number(sl.value) * Number(dg.value))+Number(pvc);
}


function chonloai(){
    var dg=document.getElementById('dongia');
    var loaihang=document.getElementById('chonhang').value;

    if(loaihang==='loai1'){
        dg.value=5000;
    }else if(loaihang==='loai2'){
        dg.value=7000;
    }else if(loaihang==='loai3'){
        dg.value=8000;
    }else{
        dg.value=0;
    }
    thanhtien();
}
function diadiem(){
    var noi=document.getElementsByName('ht');
    if(noi[0].checked){
        pvc=0;
    }
    if(noi[1].checked){
        pvc=300;
    }
    thanhtien();
}


function datmua(){
    var name=document.getElementById('name');
    var email=document.getElementById('email');
    var tel=document.getElementById('phone');
    var password=document.getElementById('password');
    var repass=document.getElementById('repass');
    var sl=document.getElementById('soluong');
    var dg=document.getElementById('dongia');
    var loaihang = document.getElementById('chonhang');

    let isvalid=true;
    let nameRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
     
    if(name.value.trim()==""){
        name.style.backgroundColor='red';
        document.getElementById('error-name').innerText='Nhap ten';
        isvalid=false;
    }else if(!nameRegex.test(name.value)){
        name.style.backgroundColor='red';
        document.getElementById('error-name').innerText='ten chu hoa , chu thuong';
        isvalid=false
    }else{
        name.style.backgroundColor='white';
        document.getElementById('error-name').innerText='';
    }

    let EmailRegex=/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if(email.value.trim()==""){
        email.style.backgroundColor='red';
        document.getElementById('error-email').innerText='Nhap email';
        isvalid=false;
    }else if(!EmailRegex.test(email.value)){
        email.style.backgroundColor='red';
        document.getElementById('error-email').innerText='Email khong hop le';
        isvalid=false
    }else{
        email.style.backgroundColor='white';
        document.getElementById('error-email').innerText='';
    }

    let telRegex = /^(03|09|08)\d{8}$/;
     if(tel.value.trim()==""){
        tel.style.backgroundColor='red';
        document.getElementById('error-phone').innerText='Nhap so dien thoai';
        isvalid=false;
    }else if(!telRegex.test(tel.value)){
        tel.style.backgroundColor='red';
        document.getElementById('error-phone').innerText='SDT khong hop le';
        isvalid=false
    }else{
    
        tel.style.backgroundColor='white';
        document.getElementById('error-phone').innerText='';
    }

    let PassRegex = /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
     if(password.value.trim()==""){
        password.style.backgroundColor='red';
        document.getElementById('error-password').innerText='Nhap mat khau';
        isvalid=false;
    }else if(!PassRegex.test(password.value)){
        password.style.backgroundColor='red';
        document.getElementById('error-password').innerText='mat khau khong hop le';
        isvalid=false
    }else{
        password.style.backgroundColor='white';
        document.getElementById('error-password').innerText='';
    }

    if(repass.value.trim()==""){
        repass.style.backgroundColor='red';
        document.getElementById('error-repass').innerText='Nhap lai mat khau';
        isvalid=false;
    }else if(repass.value!==password.value){
        repass.style.backgroundColor='red';
        document.getElementById('error-repass').innerText='Mat khau khong khop';
        isvalid=false;
    }else{
        repass.style.backgroundColor='white';
        document.getElementById('error-repass').innerText='';
}

     if (loaihang.value == 'loaihang') {
        loaihang.style.backgroundColor = 'white';
        document.getElementById('error-chonhang').innerText = 'Chon loai';
        isvalid = false;
    } else {
        loaihang.style.backgroundColor = 'white';
        document.getElementById('error-chonhang').innerText = '';
    }

    if(sl.value.trim()==""){
        sl.style.backgroundColor='red';
        document.getElementById('error-soluong').innerText='nhap so luong';
    }else if(sl.value < 0){
        sl.style.backgroundColor='red';
        document.getElementById('error-soluong').innerText='nhap so luong > 0';
    }
    else{
        sl.style.backgroundColor='white';
        document.getElementById('error-soluong').innerText='';
}
    return isvalid;

}