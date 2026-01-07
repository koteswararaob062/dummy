// function outer(){
// let count=0;
// return function inner(){
//     count++;

// };
// }

// function secretholder() {
//     let secret="hidden";
//     return {
//         getSecret: () =>secret,
//         setSecret: (val) =>{secret = val;}
//     };
// }
// const x= secretholder();
// console.log(x.getSecret());
// x.setSecret("new secret");
// console.log(x.getSecret());

// function name(message,value){
//     console.log(`${this.name} ${message} ${value}`)
// }
// let person = {
//     name:"bob"

// }
// name.call(person,"hello world","value")



// function name(message,value){
//     console.log(`${this.name} ${message} ${value}`)
// }
// let person = {
//     name:"bob"

// }
// name.apply(person,["hello world","value"])


function name(message,value){
    console.log(`${this.name} ${message} ${value}`)
}
let person = {
    name:"bob"

}
const bindFun=name.bind(person,"hello world","value")
bindFun()

