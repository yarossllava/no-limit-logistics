const sharedFooter = document.querySelector("[data-shared-footer]");

if (sharedFooter) {
  const year = new Date().getFullYear();
  sharedFooter.innerHTML = `
    <div class="page-width footer-content">
      <div class="footer-contact-grid" id="footer-contact" aria-label="Kontaktné informácie">
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 1.1-.9 2-2 2C10 19 5 14 5 5c0-1.1.9-2 2-2Z"/></svg>
          <div><h2>Telefón</h2><p><a href="tel:+421111000111">+421 111 000 111</a></p></div>
        </section>
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
          <div><h2>E-mail</h2><p><a href="mailto:nolimit.logistics.project@gmail.com">nolimit.logistics.project@gmail.com</a></p></div>
        </section>
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          <div><h2>Adresa</h2><p>Hlinská 00<br>010 01 Žilina, Slovensko</p></div>
        </section>
        <section class="footer-contact-card">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <div><h2>Otváracie hodiny</h2><p>Utorok – piatok: 11:00 – 19:00<br>Sobota: 09:00 – 15:00<br>Nedeľa – pondelok: Zatvorené</p></div>
        </section>
      </div>
      <div class="footer-main">
        <div class="footer-identity">
          <a class="footer-brand" href="index.html">No Limit <span>Logistics</span></a>
        </div>
        <nav class="footer-navigation" aria-label="Navigácia v pätičke">
          <a href="index.html">Domov</a>
          <a href="sluzby.html">Služby a preprava</a>
          <a href="kalkulacka.html">Kalkulačka prepravy</a>
          <a href="index.html#tracking-form">Sledovanie zásielky</a>
          <a href="moje-no-limit.html">Môj No Limit</a>
          <a href="sluzby.html#objednanie-prepravy">Kontakt</a>
        </nav>
      </div>
      <p class="footer-data-note">Zobrazené zásielky, prepravy, kontakty a ceny sú ilustračné; sledovanie ani prepravy nie sú pripojené k živému logistickému systému.</p>
      <div class="footer-bottom">
        <p>© ${year} · No Limit Logistics</p>
        <div><a href="ochrana-udajov.html">Ochrana osobných údajov</a><a class="back-to-top" href="#main">Naspäť hore ↑</a></div>
      </div>
    </div>`;
}
