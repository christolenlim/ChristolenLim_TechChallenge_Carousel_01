$(document).ready(function () {

  // index slide yang lagi d ilihat
  let index = 0;

  // total jumlah slide
  let total = $('.slide').length;

  // lebar 1 slide
  let width = 600;

  // fungsi untuk geser slide
  function moveSlide() {
    $('.slides').animate({
      marginLeft: -(index * width)
    }, 500);
  }

  // tombol next
  $('.next').click(function () {
    index++; // untuk maju 1 slide 

    // kalau sudah lewat slide terakhir, balik ke awal
    if (index >= total) {
      index = 0;
    }

    moveSlide();
  });

  // tombol prev
  $('.prev').click(function () {
    index--; // untuk mundur 1 slide

    // kalau kurang dari 0, lompat ke slide terakhir
    if (index < 0) {
      index = total - 1;
    }

    moveSlide();
  });

});
