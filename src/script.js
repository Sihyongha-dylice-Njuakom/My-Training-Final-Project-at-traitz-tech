const  mobile= document.getElementById('mobile')
const closeBtn = document.getElementById('close')
const hamburgar = document.getElementById('hamburgar')


hamburgar.addEventListener('click', () => {
   // mobile.innerText= '='
   mobile.classList.toggle('hidden');
   hamburgar.classList.toggle('hidden');
})

closeBtn.addEventListener('click', () => {
   //  mobile.innerText= 'X'
    mobile.classList.toggle('hidden');
    hamburgar.classList.toggle('hidden');
 })
 