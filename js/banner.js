var banners = ["C:\Users\dyego\OneDrive\Área de Trabalho\Site\img\eletronicos1.jpg", "C:\Users\dyego\OneDrive\Área de Trabalho\Site\img\eletronicos.png"];
var bannersAtual = 0;

function trocaBanner() {
    bannersAtual = (bannersAtual + 1) % 2;
    document.querySelector('.destaque img').src = banners[bannersAtual];
}

var timer = setInterval(trocaBanner, 4000);
var controle = document.querySelector('.pause');

controle.onclick = function() {
    if (controle.className == 'pause') {
        clearInterval(timer);
        controle.className = 'play';
    } else {
        timer = setInterval(trocaBanner, 4000);
        controle.className = 'pause';
    }

    return false;
};