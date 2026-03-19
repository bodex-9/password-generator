const passwordbox = document.getElementById('pass');
const uppercase = "QWERTYUIOPASDFGHJKLZXCVBNM";
const lowercase = "qwertyuiopasdfghjklzxcvbnm";
const number = "1234567890";
const symbol = "~!@#$%^&*()_+=-";


function generate()
{
const length = parseInt(document.getElementById('length').value);
const useUpper = document.getElementById('upper').checked;
const useLower = document.getElementById('lower').checked;
const useNumber = document.getElementById('number').checked;
const useSymbol = document.getElementById('symbol').checked;

    if (length < 4 || length > 20) {
        alert("Length must be between 4 and 20");
        return;
    }
   let password = "";
   let all = "";

   if (useUpper) all += uppercase;
   if (useLower) all += lowercase;
   if (useNumber) all += number;
   if (useSymbol) all += symbol;

   if (all == '')
   {
    alert("YOU SHOULD AT LEAST CHOOSE ONE!")
    return;
   }
    for(let i = 0; i < length; i++)
{
    password += all[Math.floor(Math.random() * all.length)];
}
passwordbox.value = password;
}

function copypass()
{
    navigator.clipboard.writeText(passwordbox.value);
    let btncopied = document.getElementById('copied');
    btncopied.src = "imgs/copied.png";
    setTimeout( () =>
    {
        btncopied.src = "imgs/icons8-copy-24 (1).png";
    },1500);
}

