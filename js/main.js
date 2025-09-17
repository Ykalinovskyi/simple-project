const mobileNavBtn = document.querySelector('#mobile-nav-btn');
const mobileNavImg = document.querySelector('.mobile-nav-btn__img');
const mobileNav = document.querySelector('.main-header__nav');

const body = document.querySelector('.page__body');

mobileNavBtn.addEventListener('click', function(){
    this.classList.toggle('mobile-nav-open');
    mobileNav.classList.toggle('main-header__nav-open');
    body.classList.toggle('no-scroll');
    if(this.classList.contains('mobile-nav-open')) {
        mobileNavImg.src="./img/icons/close-nav-btn.svg";
    }else {
        mobileNavImg.src="./img/icons/open-nav-btn.svg"
    }
})
