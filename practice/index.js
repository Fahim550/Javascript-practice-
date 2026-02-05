let x=10;
if(true){
    let x=5;
    console.log("fun",x);
}
console.log(x);
// const arr=[1, 2, 3,4];
// console.log(arr.filter(x => x > 2));
let arr = [1, 2, 3,4,5];
arr.splice(0, 2);
// console.log(arr.slice(0, 2));
console.log(arr);
setTimeout(() => console.log("Hello"), 5000);
// setInterval(() => console.log("Repeating"), 1000);