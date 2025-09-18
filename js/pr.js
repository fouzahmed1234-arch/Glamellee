$(document).ready(function() {
    $('#openModalBtn').click(function () {
      $('#modalContent').load('../html/info.html', function () {
        var myModal = new bootstrap.Modal(document.getElementById('myModal'));
        myModal.show();
      });
    });
  });
  
  