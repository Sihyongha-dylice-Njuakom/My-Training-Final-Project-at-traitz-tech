const hamburgar = document.getElementById('hamburgar')
const closeBtn = document.getElementById('close')
const mobile = document.getElementById('mobile')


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
 