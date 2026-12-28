/* Visitor counts for groma.callil.com, kept in one private Google Sheet. For each visit it sends the site the visitor came from,
   phone or computer, and which parts and buttons they opened. No cookies, no names, no addresses, nothing anyone typed.
   It only watches the page, so the page works the same without it, and it does nothing on copies of this site. */
{
const SHEET = 'https://script.google.com/macros/s/AKfycbz_PcXn4CojOzSH2AZE0rduBT1V-w9zLckTsbFLBcrTjKW6EbEQWUOCP2vuN6so81Fb/exec'   // the script's address (it ends in /exec). Empty: nothing is counted
const KEY = 'groma-dont-count', $ = i => document.getElementById(i)
/* opening groma.callil.com/#dont-count-me once leaves that browser out; #count-me puts it back */
let skip = false
try {
  if (location.hash == '#dont-count-me') localStorage.setItem(KEY, '1')
  if (location.hash == '#count-me') localStorage.removeItem(KEY)
  skip = !!localStorage.getItem(KEY)
} catch {}
if (SHEET && location.hostname == 'groma.callil.com' && !navigator.webdriver && !skip) {
  let visit = performance.getEntriesByType?.('navigation')[0]?.type == 'reload' ? 0 : 1   // a reload isn't a new visit
  let waiting = []; const done = new Set
  const did = t => { if (!done.has(t)) { done.add(t); waiting.push(t) } }   // each thing once per visit

  /* sent together when the page is left or hidden, so a visit is one small message */
  const send = () => {
    if (!visit && !waiting.length) return
    let from = ''; try { from = new URL(document.referrer).hostname.replace(/^www\./, '') } catch {}
    const body = JSON.stringify({ visit, from: from == location.hostname ? '' : from, phone: matchMedia('(pointer:coarse)').matches, did: waiting.slice(0, 40) })
    if (navigator.sendBeacon?.(SHEET, body)) { visit = 0; waiting = [] }
  }
  addEventListener('visibilitychange', () => { if (document.visibilityState == 'hidden') send() })
  addEventListener('pagehide', send)

  /* "Design your own" and the install guide are places in the address */
  const place = () => { const t = { '#your-room': 'Opened Design your own', '#install': 'Opened the install guide' }[location.hash]; if (t) did(t) }
  addEventListener('hashchange', place); place()

  /* a part is open while the first screen is "near" one and shows Parts */
  const stage = document.querySelector('.stage'), part = () => stage.classList.contains('near') && stage.dataset.view == 'parts' ? $('name').textContent.trim() : ''
  let last = ''
  new MutationObserver(() => { const p = part(); if (p != last && (last = p)) did('Opened: ' + p) })
    .observe(stage, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'data-view'] })

  addEventListener('click', e => {
    const b = e.target.closest?.('a,button'); if (!b) return
    const t = b.textContent.trim(), p = part()
    if (b.closest('#act') && p) {
      if (t.startsWith('Download')) did('Downloaded: ' + p)
      if (t.startsWith('Copy prompt')) did('Copied prompt: ' + p)
    } else if (b.id == 'b-guide') did('Made an order guide')
    else if (b.id == 'o-all') did('Downloaded an order guide')
    else if (b.id == 'o-cartgo') did('Pressed Make a cart')
    else if (b.matches('#b-builder .get')) did('Downloaded one part from an order guide')
    else if (b.host == 'github.com') did('Went to GitHub')
  }, true)

  /* a sign-up counts once it is saved. The address itself is never read */
  for (const f of document.querySelectorAll('.mail'))
    new MutationObserver(() => { if (f.classList.contains('sent') && f.querySelector('p').textContent.startsWith('Thanks')) did('Signed up for updates') })
      .observe(f, { attributes: true, attributeFilter: ['class'] })
}
}
