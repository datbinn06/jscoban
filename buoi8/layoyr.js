var newWindow;
function mo() {
    newWindow=window.open('https://ap.poly.edu.vn/.edu.vn')
}
function dong(){
   if(newWindow){
    newWindow.close()
   }
}
function test(){
  if(newWindow.closed){
    alert('da dong')
  }else{
    alert('dang mo')
  }
}