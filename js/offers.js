$(document).ready(function () {
    $('.openOfferModalBtn').click(function () {
      $('#offerModalContent').load('../html/offer-info.html', function () {
        var offerModal = new bootstrap.Modal(document.getElementById('offerModal'));
        offerModal.show();
      });
    });
  });
