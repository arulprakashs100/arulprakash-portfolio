/**
 * PART 8 - CERTIFICATES GALLERY ENGINE
 * Manages certificate lightbox previews
 */

class CertificatesController {
  constructor() {
    this.certCards = document.querySelectorAll('.cert-card');
    this.init();
  }

  init() {
    this.certCards.forEach(card => {
      const viewBtn = card.querySelector('.btn-cert-gold');
      if (viewBtn) {
        viewBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const title = card.getAttribute('data-title');
          alert(`📜 Certificate Preview: ${title}\n(Official verified credential for Arul Prakash)`);
        });
      }
    });
  }
}

window.initCertificates = function() {
  window.certificatesApp = new CertificatesController();
};
