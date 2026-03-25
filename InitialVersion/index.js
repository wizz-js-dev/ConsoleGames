const textOut = document.createElement('div');
textOut.className = 'text-box';
const inputBox=document.querySelector('.user-input');
const inputValue=document.createElement('p');
inputValue.className='input-p';
const consoleApps = document.querySelector('.console-apps');
const button = document.querySelector('.button');
const blinkingDashBig = document.querySelector('#blinking-dash-big');
const blinkingDashSmall = document.querySelector('.blinking-dash-small');
const pageTitle = document.querySelector('.page-title');
const witheringDungeon = document.querySelector('.withering-dungeon');
const titles = ['>Press enter...', '>Choose a console game', '>The Withering Dungeon'];
let currentTitle = titles[0];
const textSlideIn = (elem, title, dash) => {
    for (let i = 0; i < title.length; i++) {
        setTimeout(() => {
            elem.innerText += title[i];
        }, 50 * i);
    }
    elem.after(dash);
    document.removeEventListener('keydown', (e) => { switchPage(e); });
};
textSlideIn(pageTitle, currentTitle, blinkingDashBig);
const switchPage = (e) => {
    if (e.key === 'Enter') {
        if (currentTitle = titles[0]) {
        }
        pageTitle.innerText = '';
        currentTitle = titles[1];
        consoleApps.style.display = 'flex';
        textSlideIn(pageTitle, currentTitle, blinkingDashBig);
        document.removeEventListener('keydown', switchPage);
    }
}
witheringDungeon.addEventListener('click', withDungClick);
function withDungClick() {
    // document.removeEventListener('keydown', switchPage);
    pageTitle.innerText = '';
    textSlideIn(pageTitle, titles[2], blinkingDashBig);
    consoleApps.style.display = 'none';
    createTextOut();
    document.addEventListener('keydown', textDisplay);
};
//a div with p's adds a new p on each click. when number of p's is a certain number, delete the first one
function createTextOut() {
    blinkingDashBig.after(textOut);
    textOut.after(inputBox);
    inputBox.style.display='flex';
}
function textDisplay(e) {
    // textOut.appendChild(inputValue);
    if (e.key === 'Enter') {
        inputValue.innerText='';
        inputValue.remove();
        if(textOut.querySelectorAll('p').length===8){
            textOut.querySelectorAll('p')[0].remove();
        };
        //if pageTitle is titles[2], array of strings in here is the relavant one. then they get looped through with the text slide in 2
        //what if the keydown passed the  key to the actual console app and thats how it was played..???
        blinkingDashBig.style.display = 'none';
        const newLine = document.createElement('p');
        const testText = 'Words here:';
        //Next steps: host the console application on a web api and create a ui to interact with it. Allow user to play the game from the browser as if it was the terminal
        textOut.appendChild(newLine);
        blinkingDashSmall.style.display = 'inline';
        textSlideIn(newLine, testText, blinkingDashSmall);
        
        
    }else{
        userInput(e.key);
    }
}
function userInput (key){
    inputValue.innerText+=key;
    document.querySelector('.input-box').appendChild(inputValue);
}
document.addEventListener('keydown', switchPage);
