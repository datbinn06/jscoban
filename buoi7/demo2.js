// console.dir(window)
// alert('xin chao ')
// window.alert("hello")

// alert(window.innerWidth)
// alert(window.innerHeight)


// document.write(location.hostname)
// function goback(){
//     history.back
// }
// function gonext(){
//     history.forward
// }

// alert('xin chao')
// function ok(){
//     var t=setTimeout('alert(`xin chao`) ',1000);
//     clearTimeout('t',1000)
// }

// function ok(){
//     var t=setInterval('alert(`xin chao`) ',1000);
//     clearInterval('t',1000)
// }
// setTimeout(function(){
//     var now=new Date();
//     var h =now.getHours();
//     var m =now.getMinutes();
//     var s=now.getSeconds()
//     document.write(h+ ':' +m +":" +s)
//     location.reload()

// }
// )

var sv=new Object();
sv.hoTen=prompt('Ho ten : ')
sv.diem=prompt('Nhap diem')
sv.hienthi=function(){
    sv.hocluc;
    if(this.diem>=5){
        this.hocluc="pass mon"
    }
    else{
        this.hocluc="tach"
    }
    document.write('Ho va ten : ' +this.hoTen+"<br>")
    document.write('diem : ' +this.diem+"<br>")
    document.write('hoc luc: ' +this.hocluc+"<br>")

}