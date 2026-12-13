// Marca a página como "com JavaScript" para liberar as animações do CSS
document.documentElement.classList.add('js');

// 1. Menu do celular: abre e fecha
const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu-principal');

function alternarMenu(abrir) {
    menu.classList.toggle('open', abrir);
    botaoMenu.setAttribute('aria-expanded', String(abrir));
    botaoMenu.querySelector('.sr-only').textContent = abrir ? 'Fechar menu' : 'Abrir menu';
}

botaoMenu.addEventListener('click', () => {
    alternarMenu(!menu.classList.contains('open'));
});

// Fecha o menu ao clicar em um link ou ao apertar Esc
menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) alternarMenu(false);
});
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') alternarMenu(false);
});

// 2. Destaca no menu a seção que está na tela
const links = document.querySelectorAll('.nav-links a');
const secoes = document.querySelectorAll('header[id], section[id], footer[id]');

const observadorMenu = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            links.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + entrada.target.id);
            });
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });

secoes.forEach((secao) => observadorMenu.observe(secao));

// 3. Os benefícios aparecem uma única vez ao rolar a página
const itens = document.querySelectorAll('.reveal');

const observadorItens = new IntersectionObserver((entradas, observador) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.2 });

itens.forEach((item, indice) => {
    item.style.transitionDelay = (indice * 80) + 'ms';
    observadorItens.observe(item);
});

// 4. Mensagem pronta no WhatsApp
const mensagem = encodeURIComponent('Olá! Quero comprar o Tônico do Broto da Bananeira.');
document.querySelectorAll('#btn-comprar, #btn-comprar-2').forEach((botao) => {
    botao.href = 'https://wa.me/5571987750551?text=' + mensagem;
});

// 5. Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
