let dog={
    dogName : 'Tom',
    weight : 2.4,
    color : 'brow',
    age : 3,
    sua : function(){
        return 'gau gau'
    }
};
// let dogColor = dog.age
// console.log(dogColor)
dog.sua()
console.log(dog.sua())


//class 
function dog(dogName,weight,color,age,sua) {
this.dogName=dogName;
this.weight=weight;
this.color=color;
this.age=age;
this.sua=function(){
    return ' gau gau';
}
}
let dog1=new Dog ('Tom',0.8,'brow','short hair')
let dog2=new Dog ('Tom2',0.9,'black','short hair')

Dog[0] = new Dog ('')
