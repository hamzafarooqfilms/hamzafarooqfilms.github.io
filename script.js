// Video lightbox: YouTube (privacy-enhanced) and Adobe embeds
const lb = document.getElementById('lb');
const frame = lb.querySelector('.lb-frame');

function openVideo(btn) {
  let src = '';
  if (btn.dataset.yt) src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
  else if (btn.dataset.adobe) src = `https://www-ccv.adobe.io/v1/player/ccv/${btn.dataset.adobe}/embed?autoplay=true`;
  if (!src) return;
  frame.innerHTML = `<iframe src="${src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video player"></iframe>`;
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeVideo() {
  lb.hidden = true;
  frame.innerHTML = '';
  document.body.style.overflow = '';
}
document.querySelectorAll('.video-thumb').forEach(b => b.addEventListener('click', () => openVideo(b)));
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) closeVideo(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeVideo(); });

// Work filters
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b === btn));
    const f = btn.dataset.f;
    document.querySelectorAll('.card').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f));
  });
});

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.featured, .section-head, .card, .credit, .about-text, .skill-group, .contact')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

document.getElementById('yr').textContent = new Date().getFullYear();
