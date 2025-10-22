let birthInput = document.getElementById('age');
let result = document.getElementById('result');
let btn = document.querySelector('.calculate');


btn.addEventListener('click', () => {
  let value = birthInput.value.trim();

  if (value === '') {
    result.style.background = 'red';
    result.textContent = '⚠️ Please enter your birth year!';
    return;
  }

  let birthYear = Number(value);
  if(isNaN(birthYear) || birthYear < 1900 || birthYear > new Date().getFullYear()){
    result.style.background = 'orange';
    result.textContent = '⚠️ Please enter a valid year!';
    return ;
  }
 let currentYear = new Date().getFullYear();
 let age = currentYear - birthYear;

 result.style.background = 'green';
   result.textContent = `✅ Your Age is ${age} years`;
  
});

