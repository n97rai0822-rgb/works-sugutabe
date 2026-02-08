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
    var qandaItem = $('.qanda__item');
    var qanaTxt = $('.qanda__txt');
    var qanaTopic = $('.qanda__topic');

    $(qandaItem).on('click',function(){
        qanaTxt.slideToggle(400);
        qanaTopic.toggleClass('active');
    });

    console.log(navList);
}