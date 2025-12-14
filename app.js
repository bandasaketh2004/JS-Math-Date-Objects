
// let number=Math.PI;
// console.log(number.toFixed(4));


// let num=Math.max(2,3,4,5);
// console.log(num)

// let num=Math.min(2,3,4,5);
// console.log(num)

// let num =Math.pow(2,7);
// console.log(num)

// let num=Math.round(3.4);
// console.log(num);

// let num=Math.floor(3.9);
// console.log(num)

// let num=Math.random();
// console.log(num);
// console.log(num.toFixed(1));
// console.log(num.toFixed(1)*10);



    // let num = Math.random();          
    // let fixedNum = num.toFixed(1);    
    // let multiplied = fixedNum * 10;   

    //  document.getElementById("result").innerText =
    //     "Random: " + num +
    //     "\nFixed (1 decimal): " + fixedNum +
    //     "\nFixed * 10: " + multiplied;


//1st method
// let date =new Date();
// console.log(date) 

//2nd method -using strings
// let date=new Date("2025,12,12");
// console.log(date) 

//3rd method - without giving in strings
// let date=new Date(2024,11,19,10,10,10);
// console.log(date) 

//4th method - based on milliseconds
// let date =new Date(123456712345);
// console.log(date)


// let date=new Date();
// document.getElementById('date').innerHTML=date;

// let date =new Date();
// console.log(date);
// console.log(date.getFullYear());
// console.log(date.getMonth());
// console.log(date.getDate());
// console.log(date.getDay());
// console.log(date.getHours());
// console.log(date.getMinutes());
// console.log(date.getSeconds());
// console.log(date.getMilliseconds());

//task 2:
// let time=new Date();
// let h=time.getHours();
// let m=time.getMinutes();
// let s=time.getSeconds();
// console.log(`${h}:${m}:${s}`);


//task 1
let a  = document.createElement('div');
let h = document.createElement('h1');
    
document.body.append(a);           
a.append(h);                     

let num = Math.random()
let otp = Math.floor(num*10000)  
h.innerHTML = 'your otp is:' + otp


// let d=new Date();
// d.setFullYear(2030);
// console.log(d)

// let current =new Date();
// console.log(current.toLocaleString());

// let current =new Date();
// console.log(current.toDateString());

// let current =new Date();
// console.log(current.toTimeString());

// let current =new Date();
// console.log(current.toLocaleDateString());

// let current =new Date();
// console.log(current.toLocaleTimeString());


//task 5
let i=document.getElementById('input');
input.onfocus =() =>{
    i.style.backgroundColor='blue';
}
input.onblur =() =>{
    i.style.backgroundColor='red';
}