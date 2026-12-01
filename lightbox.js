'use strict'
const loadImage = function(event){
    event.preventDefault();
    $lightboxImage.hide();
    $overlay.fadeIn(1000);
    let url = event.currentTarget.href;
    console.log(url);
    $lightboxImage.attr('src',url);

}
const showImage = function(event){
    $lightboxImage.delay(1000).fadeIn(1000);
}
const closeLightbox = function(event){
    if ($(event.target).is($overlay)){
        $overlay.fadeOut(1000);
    }

}

let $overlay = $('<div id="lightboxOverlay">');
let $lightboxImage = $('<img id="lightBoxImage">');
let $lightboxLinks=$('[data-lightbox]');

$('body').append($overlay);
$overlay.append($lightboxImage);
$overlay.hide();
$lightboxLinks.on('click',loadImage);
$lightboxImage.on('load',showImage);
$overlay.on('click',closeLightbox);