
var cart = document.getElementById("giohang");
var tong = document.getElementById("tongtien");


function them(btn) {
  var row = btn.parentElement.parentElement.cloneNode(true);
  cart.appendChild(row);

  var btnXoa = row.getElementsByTagName("button")[0];
  btnXoa.innerText = "Xóa";
  
  btnXoa.setAttribute("onclick", "xoa(this)");
  tinhtong();
}

function xoa(btn) {
  var row = btn.parentElement.parentElement;
  cart.removeChild(row);
  tinhtong();

}


function tinhtong(){
    var rows=cart.getElementsByTagName('tr');
    var sum = 0 ;
    for(i=0;i<rows.length;i++){
        var cells=rows[i].getElementsByTagName("td")
        var price=cells[1].innerText.slice(0);
        sum+=Number(price)
    }
    Tongtien.innerText=sum;
}