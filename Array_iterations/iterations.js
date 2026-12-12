
// ==========================================
// JAVASCRIPT ARRAY METHODS PRACTICE
// DATA + 20 QUESTIONS (WITHOUT ANSWERS)
// ==========================================


// 1. Numbers Array
const numbers = [10, 25, 30, 45, 50, 60, 75, 80, -5, 25];


// 2. Names Array
const names = ["rahul", "priya", "amit", "sneha", "karan", "neha"];


// 3. Students Array
const students = [
    { name: "Rahul", marks: 85, age: 21 },
    { name: "Priya", marks: 92, age: 22 },
    { name: "Amit", marks: 75, age: 20 },
    { name: "Sneha", marks: 88, age: 23 },
    { name: "Karan", marks: 65, age: 21 },
    { name: "Neha", marks: 95, age: 22 }
];


// 4. Nested Array
const nestedArray = [
    [1, 2, 3],
    [4, 5],
    [6, 7, 8]
];


// 5. Employees Array
const employees = [
    { name: "Rahul", age: 25 },
    { name: "Priya", age: 22 },
    { name: "Amit", age: 30 },
    { name: "Sneha", age: 24 },
    { name: "Karan", age: 28 }
];


// 6. Shopping Cart Array
const cart = [
    { product: "Laptop", price: 50000, quantity: 1 },
    { product: "Mouse", price: 500, quantity: 2 },
    { product: "Keyboard", price: 1500, quantity: 1 },
    { product: "Monitor", price: 12000, quantity: 2 }
];


// 7. Users Array
const users = [
    { name: "Rahul", age: 20 },
    { name: "Priya", age: 22 },
    { name: "Amit", age: 20 },
    { name: "Sneha", age: 25 },
    { name: "Karan", age: 22 },
    { name: "Neha", age: 25 }
];


// ==========================================
// PRACTICE QUESTIONS
// ==========================================


// Q1. Use forEach to print all numbers doubled.
numbers.forEach((a)=>{
    console.log(a*2)

})


// Q2. Use map to square all numbers.
let ass = numbers.map((num) => {
     return num *num
})
console.log("map solutions:",ass)

// Q3. Use filter to get even numbers.
let css=numbers.filter((b)=>{
    if(numbers%2===0){
        return "even"
    }else{
        return "odd"
    }
})
console.log(css)

// Q4. Use reduce to calculate sum of all numbers.
let nss = numbers.reduce((x,y)=>{
    return x+y
},0)
console.log(nss)


// Q5. Use reduce to find maximum number.
let pss = numbers.reduce((p,f)=>{
    return p>f
},0)
console.log(pss)


// Q6. Use find to get first even number.
let uss = numbers.find((p)=>{
    return p%2===0

})
console.log(uss)


// Q7. Use findIndex to locate number greater than 50.
let tss = numbers.findIndex((q)=>{
    return numbers>50

})
console.log(tss)


// Q8. Use some to check if any number is negative.
let yss = numbers.some((d)=>{
    return numbers < 0
})
console.log(yss)


// Q9. Use every to check if all numbers are positive.
let iss = numbers.every((j)=>{
    return numbers>0
})
console.log(iss)

// Q10. Convert all names into uppercase using map.
let bv = names.map((n)=>{
    return n.toUpperCase()
   
})
console.log(bv)


// Q11. Filter all students with marks greater than 80.
let hmm = students.filter((marks)=>{
    return marks.marks > 80
})
console.log(hmm)


// Q12. Calculate average marks of students using reduce.
let avg = students.reduce((v,cv)=>{
    return  v + cv.marks/students.length
},0)

console.log(avg);


// Q13. Count occurrences of each number in the array.
let arr2 = [3,5,2,4,9,4,2,2]
let count = arr2.reduce((pv,cv)=>{
     pv [cv]=(pv[cv] || 0)+1
     return pv
},{})
console.log(count);



// Q14. Flatten nested arrays using flat().
let nest = nestedArray.flat(()=>{


})



// Q15. Remove duplicate numbers using Set.
let remove = [...new Set(numbers)]
console.log(remove)

// Q16. Sort employees by age in ascending order.
let age = employees.sort((a,b)=>{
    return a.age - b.age
})
console.log(age)


// Q17. Calculate total shopping cart price
// (price * quantity) using reduce.
let total = cart.reduce((a,b)=>{
    return a+(b.price*b.quantity)
},0)
console.log(total);


// Q18. Group users by their age.
let user = users.reduce((a,b)=>{
    return users.a
})


// Q19. Chain filter and map to get squares
// of numbers greater than 50.
let chain = numbers.filter((e)=>{
    return e>50
})
.map((e)=>{
    return e*e
})
console.log(chain);

// Q20. Explain the difference between map and forEach.


// ==========================================
// WRITE YOUR CODE BELOW EACH QUESTION
// ==========================================
