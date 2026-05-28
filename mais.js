document.addEventListener("DOMContentLoaded", function () {

    const imagens = [
        "ChatGPT Image 30 de abr. de 2026, 16_38_19.png",
        "https://agenciapulsarbrasil.org/wp-content/uploads/2026/02/Pacto-Nacional-contra-Feminicidio-FOTO_05fevereiro2026.png",
        "https://www.gov.br/mj/pt-br/assuntos/noticias/lei-fortalece-rede-de-protecao-as-mulheres-e-amplia-acoes-de-prevencao-ao-feminicidio/whatsapp-image-2026-05-06-at-17-22-45.jpeg/@@images/e2b618eb-06a2-4bc8-9fe5-6217035f9db1.jpeg"
    ];

    const heroContainer = document.querySelector(".hero-image");
    const heroImg = heroContainer.querySelector("img");

    let index = 0;

    
    const prevBtn = document.createElement("button");
    prevBtn.innerHTML = "❮";
    prevBtn.className = "carousel-btn prev";

    const nextBtn = document.createElement("button");
    nextBtn.innerHTML = "❯";
    nextBtn.className = "carousel-btn next";

    heroContainer.appendChild(prevBtn);
    heroContainer.appendChild(nextBtn);

    function trocarImagem() {
        heroImg.style.opacity = "0";

        setTimeout(() => {
            heroImg.src = imagens[index];
            heroImg.style.opacity = "1";
        }, 400);
    }

    function proximaImagem() {
        index = (index + 1) % imagens.length;
        trocarImagem();
    }

    function imagemAnterior() {
        index = (index - 1 + imagens.length) % imagens.length;
        trocarImagem();
    }

    nextBtn.addEventListener("click", proximaImagem);
    prevBtn.addEventListener("click", imagemAnterior);

    setInterval(proximaImagem, 5000);

    
    const musica = new Audio("starostin-documentary-sad-sorrowful-music-479773.mp3");
    musica.loop = true;
    musica.volume = 0.3;

    document.body.addEventListener("click", function () {
        musica.play();
    }, { once: true });

    
    const clickSound = new Audio("universfield-computer-mouse-click-352734.mp3");

    document.querySelectorAll(".btn").forEach(btn => {
        btn.addEventListener("click", () => {
            clickSound.currentTime = 0;
            clickSound.play();
        });
    });

});