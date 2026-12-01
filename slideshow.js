'use strict'

// function definitions
const playSlides = function(){
    timer = setInterval(nextSlide,interval);
}

const nextSlide = function(){
    //console.log('switching to slide',currentSlide);
    $images.fadeOut(1000);
    $captions.fadeOut(1000);
    $name.fadeOut(1000);
    currentSlide++;
    if(currentSlide>= $images.length) currentSlide=0;
    $images.eq(currentSlide).fadeIn(1000);
    $captions.eq(currentSlide).fadeIn(1000);
    $name.eq(currentSlide).fadeIn(1000);

}
const pauseSlide =function(event){
    clearInterval(timer);

}

// variable declarations
let $images =$('#slides img');
let $captions = $('#captions p');
let $name = $('#name h1');
let currentSlide = 0;
let interval=3000;
let timer;

// script initialisation
$images.not($images.first()).hide();
$captions.not($captions.first()).hide();
$name.not($name.first()).hide();

playSlides();

$images.on('mouseenter',pauseSlide);
$images.on('mouseleave',playSlides);

$('#slides').on('click',nextSlide);

