const slides = document.querySelectorAll('.slide');
// يجمع كل الصور الذي فيه سلايدر
let current = 0;
// يبدا من صفر بمعنى من اول صوره

function showNextSlide() {
  slides[current].classList.remove('active');
  // يخفي الصورة الاوله من السلايدر الشغال
  current = (current + 1) % slides.length;
  // يزيد واحد عشان ينقل الى الصورة الاخرى
  slides[current].classList.add('active');
  // يضيف السلايدر الجديد فيظخر السلايدر الذي بعدة
}

setInterval(showNextSlide,5000);
// ينفذ الجاله ويتغير كل 5 ثواني


