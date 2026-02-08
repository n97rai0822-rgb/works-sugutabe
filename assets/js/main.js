'use strict';
{
    // menu 
    const headerBtn = document.querySelector('.header__btn');
    const navBtn = document.querySelector('.nav__btn');
    const nav = document.querySelector('.nav');
    const navItem = document.querySelectorAll('.nav__item a');

    headerBtn.addEventListener('click',function(){
        nav.classList.add('open');
    });

    navBtn.addEventListener('click',function(){
        nav.classList.remove('open');
    });

    for(let i = 0; i < navItem.length; i++){
        navItem[i].addEventListener('click',function(){
            nav.classList.remove('open');
        });
    };

    // pc menu scroll
    var pos = 0;
    var navList = $('.nav__list');

    $(window).on('scroll',function(){
        if($(this).scrollTop() < pos){
            navList.removeClass('hide');
        }else{
            navList.addClass('hide');
        }
        pos = $(this).scrollTop();
    });


    // Q&A
    $('.qanda__item').on('click', function() {
    // クリックした要素内の .qanda__txt を toggle
    $(this).find('.qanda__txt').slideToggle(400);

    // クリックした要素内の .qanda__topic を toggle
    $(this).find('.qanda__topic').toggleClass('active');
    });
}