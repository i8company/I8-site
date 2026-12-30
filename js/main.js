document.addEventListener('DOMContentLoaded', () => {
    // 1. Barra do topo e menu do celular
    const navbar = document.querySelector('.navbar');
    const marcarRolagem = () => navbar.classList.toggle('rolou', window.scrollY > 24);
    window.addEventListener('scroll', marcarRolagem, { passive: true });
    marcarRolagem();

    const botaoMenu = navbar.querySelector('.nav-toggle');
    const menu = document.getElementById('menu');
    const abrirMenu = (aberto) => {
        navbar.classList.toggle('menu-aberto', aberto);
        document.body.classList.toggle('sem-rolagem', aberto);
        botaoMenu.setAttribute('aria-expanded', String(aberto));
        botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    };
    botaoMenu.addEventListener('click', () => abrirMenu(botaoMenu.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navbar.classList.contains('menu-aberto')) {
            abrirMenu(false);
            botaoMenu.focus();
        }
    });
    window.matchMedia('(min-width: 992px)').addEventListener('change', () => abrirMenu(false));

    // 2. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close other items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .fade-in-up, .slide-in-left, .slide-in-right').forEach(el => observer.observe(el));

    // 4. Rolagem suave nos links da própria página (vale também para os botões criados depois)
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const id = link.getAttribute('href').slice(1);
        const alvo = id ? document.getElementById(id) : document.body;
        if (!alvo) return;
        e.preventDefault();
        const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const topo = id ? alvo.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight + 1 : 0;
        window.scrollTo({ top: topo, behavior: suave ? 'smooth' : 'auto' });
        history.replaceState(null, '', id ? '#' + id : location.pathname);
    });

    // Nas políticas, a aba da página atual começa visível no celular
    const abaAtual = document.querySelector('.politicas-nav [aria-current]');
    if (abaAtual) abaAtual.parentElement.scrollLeft = abaAtual.offsetLeft - 24;

    // 5. Phone Mask
    const telInput = document.getElementById('telefone');
    if (telInput) {
        telInput.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length > 11) v = v.substring(0, 11);
            if (v.length > 10) {
                v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
            } else if (v.length > 6) {
                v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
            } else if (v.length > 2) {
                v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
            } else if (v.length > 0) {
                v = v.replace(/^(\d{0,2})/, '($1');
            }
            e.target.value = v;
        });
    }
});
