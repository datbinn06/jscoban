function dangky() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const tel = document.getElementById("tel");
    const oldpass = document.getElementById("oldpass");
    const newpass = document.getElementById("newpass");
    const repass = document.getElementById("repass");


    let isvalid = true;
    let nameRang = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    // Name
    if (name.value.trim() == "") {
        name.classList.add("input-error");
        document.getElementById("erro-name").innerText = "Không được để trống";
        isvalid = false;
    } else if (!nameRang.test(name.value)) {
        name.style.backgroundColor = "red";
        document.getElementById("erro-name").innerText = "Tên gồm chữ hoa, chữ thường và tối thiểu 6 ký tự";
        isvalid = false;
    } else {
        name.style.border = "1px solid black"; 
        document.getElementById("erro-name").innerText = "";
    }

    // Email
    let emailRang = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (email.value.trim() == "") {
        email.style.backgroundColor = "red";
        document.getElementById("erro-email").innerText = "Không được để trống";
        isvalid = false;
    }else if(!emailRang.test(email.value)){
        email.style.backgroundColor="red";
        document.getElementById("erro-email").innerText="Email khong hop le"
    } else {
        email.style.backgroundColor = "white";
        document.getElementById("erro-email").innerText = "";
    }

    // Tel
    let telRang=/^(03|09|08)\d{8}$/;
    if (tel.value.trim() == "") {
        tel.style.backgroundColor = "red";
        document.getElementById("erro-tel").innerText = "Không được để trống";
        isvalid = false;
    }else if(!telRang.test(tel.value)){
        tel.style.backgroundColor="red";
        document.getElementById("erro-tel").innerText="Sdt khong hop le";
        isvalid=false;
    }else {
        tel.style.backgroundColor = "white";
        document.getElementById("erro-tel").innerText = "";
    }

    // Old password
    
    if (oldpass.value.trim() == "") {
        oldpass.style.backgroundColor = "red";
        document.getElementById("erro-oldpass").innerText = "Không được để trống";
        isvalid = false;
    } else if(oldpass.value!=="Nhung44@"){
        oldpass.style.backgroundColor = "red";
        document.getElementById("erro-oldpass").innerText = "Mat khau cu khong dung";
        isvalid = false;
    }
    else {
        oldpass.style.backgroundColor = "white";
        document.getElementById("erro-oldpass").innerText = "";
    }

    // New password
    let newRang = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (newpass.value.trim() == "") {
        newpass.style.backgroundColor = "red";
        document.getElementById("erro-newpass").innerText = "Không được để trống";
        isvalid = false;
    } else if (!newRang.test(newpass.value)) {
        newpass.style.backgroundColor = "red";
        document.getElementById("erro-newpass").innerText = "Mat khau gồm chữ hoa, chữ thường và tối thiểu 6 ký tự";
        isvalid = false;
    }
    else {
        newpass.style.backgroundColor = "white";
        document.getElementById("erro-newpass").innerText = "";
    }

    // Re-password

    if (repass.value.trim() == "") {
        repass.style.backgroundColor = "red";
        document.getElementById("erro-repass").innerText = "Không được để trống";
        isvalid = false;
    } else if(repass.value!==newpass.value){
        repass.style.backgroundColor = "red";
        document.getElementById("erro-repass").innerText = "Mat khau khong khop";
        isvalid = false;
    }else {
        repass.style.backgroundColor = "white";
        document.getElementById("erro-repass").innerText = "";
    }
    if (!gt.checked && !fb.checked) {
        document.getElementById("erro-radio").innerText = "Chon hinh thuc hoc";
        isvalid = false;
    }

    
    if (isvalid) {
        alert("Bạn đã đăng ký thành công");
    }
    return isvalid;
}
