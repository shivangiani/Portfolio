


const projects = {
    pms:         {emoji:'👥', },
    qpr:         {emoji:'/img/wrk_img/uximg/Travel RequestTemplate.png', },
    ecn:         {emoji:'/img/wrk_img/uximg/Travel_Template.png', },
    battery:     {emoji:'🔋', },
    guesthouse:  {emoji:'', },
    mobile:      {emoji:'📱', },
    fitness:     {emoji:'🏋️‍♀️', },
    smart_factory:{emoji:'🏭',},
    ai_minda:    {emoji:'🤖', },
    ems_dash:    {emoji:'⚡', },
    investor_mom:{emoji:'📝', },
    portfolio:   {emoji:'🌸', },
    banners:     {emoji:'📢', },
    stickers:    {emoji:'🌸✨',},
    social_kit:  {emoji:'📱', },
    vshiptit:    { emoji:'/img/wrk_img/uximg/VShipIt.png', },
    fsdc:    { emoji:'/img/wrk_img/uximg/FSDC_Template.png', },
    battery: {emoji:'/img/wrk_img/uximg/UnoMindaCare.png'}
};

function openModal(id) {
    const p = projects[id];
    if (!p) return;
    document.getElementById('modal-content').innerHTML = `
        <img src="${p.emoji}" class="modal-placeholder">
    `;
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
}

function handleOverlayClick(e) {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Marquee
const track = document.getElementById('marquee');
track.innerHTML += track.innerHTML;

// NZ scroll reveal
const nzCards = document.querySelectorAll('.nz-card');
const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay) || 0;
            setTimeout(() => entry.target.classList.add('visible'), delay);
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });
nzCards.forEach(c => obs.observe(c));
