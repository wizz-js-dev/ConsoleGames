const landingPage = document.querySelector('.console-display');
const consoleApps = document.querySelector('.main-page');
const button = document.querySelector('#button');
const blinkingDash = document.querySelector('#blinking-dash');
const titleSlideIn = ()=>{
    for(let i=0;i<titleText.length;i++){
        setTimeout(()=>{
            pageTitle.innerText+=titleText[i];
        },50*i);
    }
    pageTitle.after(blinkingDash);
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        landingPage.style.display = 'none';
        consoleApps.style.display = 'block';
        titleSlideIn();
    }
});
const titleText="Console Applications";




const pageTitle=document.querySelector('.cons-page-title');
