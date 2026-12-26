window.SHOP_URL = "https://buy.stripe.com/4gMeV69N36UY73d2U538400";
window.PAYMENT_URL = "https://buy.stripe.com/4gMeV69N36UY73d2U538400";
window.DOWNLOAD_PDF = "";
window.DOWNLOAD_XLSX = "";
window.CONTACT_EMAIL = "kontakt@twojadomena.pl";
window.SELLER_NAME = "[IMIĘ I NAZWISKO / NAZWA FIRMY]";
window.PRICE = "59 zł";

document.addEventListener('DOMContentLoaded', function () {
  var shop = (window.SHOP_URL || '').trim();
  if (shop) document.querySelectorAll('.js-buy').forEach(function (a) { a.href = shop; a.rel = 'noopener'; });
  var footer = document.querySelector('.footer-grid');
  if (footer && !footer.querySelector('.legal-links')) {
    var d = document.createElement('div');
    d.className = 'legal-links';
    d.style.cssText = 'width:100%;margin-top:18px;padding-top:16px;border-top:1px solid #D8D2C6;font-size:11px;line-height:1.8';
    d.innerHTML = '<a href="regulamin.html">Regulamin</a> · <a href="prywatnosc.html">Polityka prywatności</a> · <a href="dostawa.html">Dostawa</a> · <a href="zwroty.html">Zwroty i reklamacje</a> · <a href="mailto:' + window.CONTACT_EMAIL + '">Kontakt</a>';
    footer.appendChild(d);
  }
});
