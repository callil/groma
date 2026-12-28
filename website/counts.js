/* What gets counted on groma.callil.com, besides the visit itself: names of parts and buttons, never anything typed.
   It only watches the page, so the page works the same without it. goatcounter.js does the sending.
   Copies of this site don't count: it only runs at the address below. */
{
const NAME = ''   // the account name at goatcounter.com. Empty: nothing is counted
if (NAME && location.hostname == 'groma.callil.com') {
  window.goatcounter = { endpoint: `https://${NAME}.goatcounter.com/count` }
  const s = document.createElement('script'); s.src = 'goatcounter.js'; s.onload = start; document.head.append(s)
}
function start() {
const $ = i => document.getElementById(i), slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const count = (path, title) => { try { window.goatcounter?.count?.({ path, title, event: true }) } catch {} }   // a browser that blocks storage throws here

/* "Design your own" and the install guide are places in the address */
const place = () => { const p = { '#your-room': ['design-your-own', 'Opened Design your own'], '#install': ['install-guide', 'Opened the install guide'] }[location.hash]; if (p) count(...p) }
addEventListener('hashchange', place); place()

/* a part is open while the first screen is "near" one and shows Parts */
const stage = document.querySelector('.stage[data-view]') ?? document.querySelector('.stage'), part = () => stage.classList.contains('near') && stage.dataset.view == 'parts' ? $('name').textContent : ''
let last = ''
new MutationObserver(() => { const p = part(); if (p != last && (last = p)) count('part-' + slug(p), 'Opened part: ' + p) })
  .observe(stage, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'data-view'] })

addEventListener('click', e => {
  const b = e.target.closest?.('a,button'); if (!b) return
  const t = b.textContent.trim(), p = part()
  if (b.closest('#act') && p) {
    if (t.startsWith('Download')) count('download-' + slug(p), 'Downloaded: ' + p)
    if (t.startsWith('Copy prompt')) count('prompt-' + slug(p), 'Copied prompt: ' + p)
  } else if (b.id == 'b-guide') count('order-guide', 'Made an order guide')
  else if (b.id == 'o-all') count('order-download', 'Downloaded everything in an order guide')
  else if (b.id == 'o-cartgo') count('order-cart', 'Pressed Make a cart')
  else if (b.matches('#b-builder .get')) count('order-part-download', 'Downloaded one part from an order guide')
  else if (b.host == 'github.com') count('github', 'Went to GitHub')
}, true)

/* a sign-up counts once it is saved. The address itself is never read */
for (const f of document.querySelectorAll('.mail')) { let was = false
  new MutationObserver(() => { const ok = f.classList.contains('sent') && f.querySelector('p').textContent.startsWith('Thanks'); if (ok && !was) count('sign-up', 'Signed up for updates'); was = ok })
    .observe(f, { attributes: true, attributeFilter: ['class'] }) }
}
}
