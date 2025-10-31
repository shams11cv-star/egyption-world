const wrappr = document.querySelector('.wrappr');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const but_login = document.querySelector('.but_login');
const iconclose = document.querySelector('.icon-close');
const home = document.querySelector('.home');
const homepage = document.querySelector('.home-page');
const iconclosehome = document.querySelector('.icon-close-home');

registerLink.addEventListener('click', ()=> {
    wrappr.classList.add('active');
} );

loginLink.addEventListener('click', ()=> {
    wrappr.classList.remove('active');
} );

but_login.addEventListener('click', ()=> {
    wrappr.classList.add('active-popup');
} );

iconclose.addEventListener('click', ()=> {
    wrappr.classList.remove('active-popup');
} );



home.addEventListener('click', ()=> {
    wrappr.classList.remove('active-popup');
} );

// homepage.addEventListener('click', ()=> {
//     wrappr.classList.add('active');
// } );

// homepage.addEventListener('click', ()=> {
//     wrappr.classList.remove('active');
// } );

home.addEventListener('click', ()=> {
    homepage.classList.add('actived');

});

iconclosehome.addEventListener('click', ()=> {
    homepage.classList.remove('actived');

});

but_login.addEventListener('click', ()=> {
    homepage.classList.remove('actived');

});


