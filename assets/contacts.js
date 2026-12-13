/* The optional profile needs the owner's verified public URL. */
const portfolioContacts = { facebook: '' };
if (portfolioContacts.facebook) {
  const link = document.createElement('a');
  link.href = portfolioContacts.facebook;
  link.target = '_blank';
  link.rel = 'noopener';
  link.className = 'chan';
  link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M14 22v-9h3l.5-3H14V8c0-1 .4-2 2-2h1.7V3.2L15.4 3C12.2 3 10 5 10 8v2H7v3h3v9z"/></svg><span>Facebook</span><span class="chan-h">↗</span>';
  document.querySelector('#contact .channels').append(link);
}
