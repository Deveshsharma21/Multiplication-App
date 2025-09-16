//Variables for creating random numbers
const num1 = Math.floor(Math.random()*20)+1;
const num2 = Math.floor(Math.random()*20)+1;

const score = document.querySelector('.score');
const form = document.querySelector('#form');
const input = document.querySelector('#input');

//Assigning values of random numbers to the question
const question = document.querySelector('#question');
question.innerHTML = `What is ${num1} Multiply by ${num2}`;

const correctAns = num1*num2;
let i = JSON.parse(localStorage.getItem('i'));

if(!i){
    i=0;
}

score.innerHTML = `score: ${i}`;

form.addEventListener('submit', (event)=>{
 //event.preventDefault();
 console.log(input.value);

 const userAns = +input.value;

 if(userAns == correctAns){
    i++;
    updateLocalStorage();
 }else{
    i--;
    updateLocalStorage();
 }
})

function updateLocalStorage(){
    localStorage.setItem('i',JSON.stringify(i));
}



