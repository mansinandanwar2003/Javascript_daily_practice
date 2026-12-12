let arr =["mansi","sudhnshu","aman"]
// first question : remove elements with splice
arr.splice(1,2)
console.log(arr)
// second question : add elements with splice
arr.splice(0,"new","open")
console.log(arr)
// third question : copy array with slice
let a = [1,2,3,4,5]
 let b =a.slice(1,3)
 console.log(a,b)
 // fourth question : index of a element
 console.log(a.indexOf(3));
// fifth question : contains
console.log(arr.includes("mansi"));
// sixth question : join with .
console.log(a.join("."));
// seventh question : merge array
let c = [...arr,...a]
console.log(c);
// eighth question :maximum value
console.log(Math.max(...a));
// ninth question :swap variables
const [n,s]=arr
console.log(n,s);