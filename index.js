const backgrnd = document.getElementById("backgrnd");
const light = document.getElementById("light");
const dark = document.getElementById("dark");
const gamecard = document.getElementById("game-card"); 
const gamehead = document.getElementById("gamehead");
const attempts = document.getElementById("attempts");
const guessNumber = document.getElementById("guessNumber");
const directions = document.getElementById("directions");
const inputbox = document.getElementById("inputbox");
const submitbtn = document.getElementById("submit-btn");
const lowfeed = document.getElementById("low-feedback");
const highfeed = document.getElementById("high-feedback");
const darkarrow = document.getElementById("lightarrow-low");
const lightarrow = document.getElementById("darkarrow-low");
const darkarrow2 = document.getElementById("darkarrow-high");
const lightarrow2 = document.getElementById("lightarrow-high");
const errormsg = document.getElementById("errormsg");
const lighterror = document.getElementById("lighterror");
const darkerror = document.getElementById("darkerror");
const resetbtn = document.getElementById("reset-btn");
const modalwindow = document.getElementById("modalwindow");
const playagain = document.getElementById("play-again");
const rightnumber = document.getElementById("rightnumber");
const attemptCount = document.getElementById("attemptCount");

let clickcount = 0;

submitbtn.addEventListener('click', function(){
    clickcount++;

    attemptCount.textContent = `${clickcount}`;
});

dark.addEventListener('click', function(){
    backgrnd.style.backgroundColor = '#0B0F19';
    gamecard.style.backgroundColor = '#131A2A';
    attempts.style.backgroundColor = '#1E293B';
    attempts.style.borderColor = '#263248';
    attempts.style.color = '#64748B';
    light.style.display = 'flex';
    dark.style.display = 'none';
    gamehead.style.color = '#FFFFFF';
    guessNumber.style.color = '#FFFFFF';
    inputbox.style.backgroundColor = '#1E293B';
    inputbox.style.borderColor = '#263248';
    inputbox.style.color = '#64748B';
    submitbtn.style.backgroundColor = '#4F46E5';
    lowfeed.style.backgroundColor = '#172554';
    lowfeed.style.borderColor = '#1E40AF';
    lowfeed.style.color = '#93C5FD';
    highfeed.style.backgroundColor = '#2D1B0E';
    highfeed.style.borderColor = '#7C2D12';
    highfeed.style.color = '#FDBA74';
    errormsg.style.backgroundColor = '#450A0A';
    errormsg.style.borderColor = '#7F1D1D';
    errormsg.style.color = '#FCA5A5';
    darkarrow.style.display = 'block';
    lightarrow.style.display = 'none';
    darkarrow2.style.display = 'block';
    lightarrow2.style.display = 'none';
    lighterror.style.display = 'none';
    darkerror.style.display = 'block';
    resetbtn.style.color = '#64748B';
    resetbtn.style.backgroundColor = '#1E293B';
    resetbtn.style.borderColor = '#263248';
});

light.addEventListener('click', function(){
    backgrnd.style.backgroundColor = '#F6F7F9';
    gamecard.style.backgroundColor = '#FFFFFF';
    attempts.style.backgroundColor = '#F6F7F9';
    attempts.style.borderColor = '#E2E8F0';
    attempts.style.color = 'black';
    light.style.display = 'none';
    dark.style.display = 'flex';
    gamehead.style.color = 'black';
    guessNumber.style.color = 'black';
    inputbox.style.backgroundColor = '#F6F7F9';
    inputbox.style.borderColor = '#E2E8F0';
    submitbtn.style.backgroundColor = '#4F46E5';
    lowfeed.style.backgroundColor = '#EFF6FF';
    lowfeed.style.borderColor = '#BFDBFE';
    lowfeed.style.color = '#1D4ED8';
    highfeed.style.backgroundColor = '#FFF7ED';
    highfeed.style.borderColor = '#FED7AA';
    highfeed.style.color = '#C2410C';
    errormsg.style.backgroundColor = '#FEF2F2';
    errormsg.style.borderColor = '#FECACA';
    errormsg.style.color = '#B91C1C';
    darkarrow.style.display = 'none';
    lightarrow.style.display = 'block';
    darkarrow2.style.display = 'none';
    lightarrow2.style.display = 'block';
    lighterror.style.display = 'block';
    darkerror.style.display = 'none';
    resetbtn.style.color = 'black';
    resetbtn.style.backgroundColor = '#FFFFFF';
    resetbtn.style.borderColor = '#E2E8F0';
});

submitbtn.disabled = true;

function enablebtn(){
    inputbox.addEventListener("input", () =>{
        submitbtn.disabled = inputbox.value.trim() === "";
        resetbtn.style.display = 'block';
    });
};

enablebtn();

function resetgame(){
    resetbtn.addEventListener('click', function(){
        submitbtn.disabled = inputbox.value = "";
        resetbtn.style.display = 'none';
        lowfeed.style.display = 'none';
        highfeed.style.display = 'none';
        gamecard.style.height = '500px';
        inputbox.style.backgroundColor = '#F6F7F9';
        inputbox.style.borderColor = '#E2E8F0';
        inputbox.style.color = 'black';
    });
};

resetgame();

const randomNumber = Math.floor(Math.random() * 100) + 1;
console.log(randomNumber); // Outputs a whole number from 1 to 100


submitbtn.addEventListener('click', function(){
    const getnumber = inputbox.value.trim();
    const numbervalue = Number(getnumber);

    if(randomNumber === numbervalue){
        modalwindow.style.display = 'flex';
        rightnumber.innerText = `${randomNumber}`;
        errormsg.style.display = 'none';
    } else if(numbervalue > randomNumber && numbervalue < 101) {
        highfeed.style.display = 'flex';
        lowfeed.style.display = 'none';
        errormsg.style.display = 'none';
    } else if(numbervalue < randomNumber && numbervalue > 0) {
        highfeed.style.display = 'none';
        lowfeed.style.display = 'flex';
        errormsg.style.display = 'none'
    } return;
});

playagain.addEventListener('click', function(){
    modalwindow.style.display = 'none';
    submitbtn.disabled = inputbox.value = "";
    resetbtn.style.display = 'none';
    lowfeed.style.display = 'none';
    highfeed.style.display = 'none';
    gamecard.style.height = '500px';
    inputbox.style.backgroundColor = '';
    inputbox.style.borderColor = '#E2E8F0';
    inputbox.style.color = 'black';
    errormsg.style.display = 'none';
});

function catcherror () {
    submitbtn.addEventListener('click', function(){
    const getnumber = inputbox.value.trim();
    const numbervalue = Number(getnumber);

    if(numbervalue === 0 || numbervalue < 0.99 || numbervalue >= 101) {
        errormsg.style.display = 'flex';
        highfeed.style.display = 'none';
        lowfeed.style.display = 'none';
    } return;
});
};

catcherror();