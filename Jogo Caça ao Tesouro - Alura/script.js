const scenes = {
    start: {
        text: "Você encontrou o mapa! Para onde você deseja ir primeiro?",
        img: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=600",
        options: [
            { text: "Viajar pelas cidades (Rota Urbana)", next: "city" },
            { text: "Explorar as montanhas (Rota Selvagem)", next: "nature" }
        ]
    },
    city: {
        text: "Você está em uma metrópole antiga. Um rival está seguindo você nos arquivos do museu!",
        img: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600",
        options: [
            { text: "Esconder-se nas sombras", next: "clue" },
            { text: "Confrontar o rival", next: "giveUp" }
        ]
    },
    nature: {
        text: "O ar é frio e a caverna à frente parece perigosa. Você entra?",
        img: "https://images.unsplash.com/photo-1505051508008-923feaf90180?w=600",
        options: [
            { text: "Entrar na caverna", next: "trap" },
            { text: "Desistir e voltar", next: "giveUp" }
        ]
    },
    clue: {
        text: "Sucesso! Você encontrou o local exato na cripta da Sé. O tesouro é seu!",
        img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600",
        options: [{ text: "Jogar Novamente", next: "start" }]
    },
    trap: {
        text: "Uma armadilha de flechas! Você consegue se esquivar?",
        img: "https://images.unsplash.com/photo-1533038590840-1cde6e668a91?w=600",
        options: [
            { text: "Esquivar", next: "win" },
            { text: "Tentar bloquear (Arriscado)", next: "giveUp" }
        ]
    },
    win: {
        text: "A câmara se abre revelando ouro e o Cálice de Âmbar! Você venceu!",
        img: "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?w=600",
        options: [{ text: "Jogar Novamente", next: "start" }]
    },
    giveUp: {
        text: "A jornada foi demais para você. O tesouro continua perdido nas páginas da história.",
        img: "https://images.unsplash.com/photo-1499244015948-ac7562a4d12d?w=600",
        options: [{ text: "Tentar de Novo", next: "start" }]
    }
};

function updateScene(sceneKey) {
    const scene = scenes[sceneKey];
    document.getElementById("text").innerText = scene.text;
    document.getElementById("scene-img").src = scene.img;
    
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = ""; // Limpa botões anteriores

    scene.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt.text;
        btn.onclick = () => updateScene(opt.next);
        optionsContainer.appendChild(btn);
    });
}

// Inicia o jogo
updateScene("start");