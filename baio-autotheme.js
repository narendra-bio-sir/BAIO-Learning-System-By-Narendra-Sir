/* Day and night theme, by the phone's clock: light from 7 am, dark from 6 pm.
   Runs first in <head> on every page, before the page reads its saved theme (localStorage baio_theme).
   At each switch time the theme follows the clock; a student who taps the theme button keeps that
   choice until the next switch time. */
(function () {
  try {
    var d = new Date(), h = d.getHours(), night = h >= 18 || h < 7;
    if (h < 7) d.setDate(d.getDate() - 1);            /* the night that started at 6 pm yesterday */
    var slot = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + (night ? 'n' : 'd');
    if (localStorage.getItem('baio_theme_slot') !== slot) {
      localStorage.setItem('baio_theme_slot', slot);
      localStorage.setItem('baio_theme', night ? 'dark' : 'light');
    }
  } catch (e) {}
})();
