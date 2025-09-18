
$(document).ready(function () {
    $('#sendbtn').click(function () {
      // إظهار رسالة أسفل الزر
      $('#notify')
        .text("🎉 تم إرسال رسالتك بنجاح!")
        .fadeIn(400)
        .delay(3000)
        .fadeOut(400);


        $('#name').val('');
        $('#Email').val('');
        $('#message').val('');
    
    });
  });
  