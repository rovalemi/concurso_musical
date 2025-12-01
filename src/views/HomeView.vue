<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function startGame() {
    router.push('/game')
}
</script>

<template>
    <main class="home-container" role="main" aria-label="Concurso musical">
        <div class="stars"></div>
        <div class="content-wrapper">
            <header class="header-section">
                <div class="title-wrapper">
                    <h1 class="main-title">
                        <span class="title-line">🎸 MUSIC</span>
                        <span class="title-line">QUIZ CHALLENGE</span>
                    </h1>
                    <div class="title-glow"></div>
                </div>
                <p class="subtitle">Pon a prueba tu oído musical con solo 5 segundos de cada canción</p>
            </header>

            <section class="rules-section" aria-label="Reglas del juego">
                <div class="rules-card">
                    <h2 class="rules-title">📋 REGLAS DEL JUEGO</h2>
                    <ul class="rules-list">
                        <li class="rule-item">
                            <span class="rule-icon">🎵</span>
                            <span>10 canciones aleatorias de un total de 20</span>
                        </li>
                        <li class="rule-item">
                            <span class="rule-icon">⏱️</span>
                            <span>Solo 5 segundos de audio por canción</span>
                        </li>
                        <li class="rule-item">
                            <span class="rule-icon">🎯</span>
                            <span>4 opciones de respuesta por pregunta</span>
                        </li>
                        <li class="rule-item">
                            <span class="rule-icon">💎</span>
                            <span>+10 puntos por acierto, -5 por fallo</span>
                        </li>
                        <li class="rule-item">
                            <span class="rule-icon">⚡</span>
                            <span>Si no respondes a tiempo: 0 puntos</span>
                        </li>
                        <li class="rule-item">
                            <span class="rule-icon">🏆</span>
                            <span>Ranking de las 10 mejores puntuaciones</span>
                        </li>
                    </ul>
                </div>
            </section>

            <button @click="startGame" class="start-button" aria-label="Comenzar el juego">
                <span class="button-text">COMENZAR JUEGO</span>
                <span class="button-glow"></span>
                <span class="button-shine"></span>
            </button>

            <footer class="footer-section" aria-label="Créditos">
                <p class="footer-text">Desarrollado con Vue 3 • Howler.js • Pinia</p>
            </footer>
        </div>
    </main>
</template>

<style scoped>
.home-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    position: relative;
    overflow: hidden;
}

.stars {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image:
        radial-gradient(2px 2px at 20% 30%, #fff, transparent),
        radial-gradient(2px 2px at 60% 70%, #8a2be2, transparent),
        radial-gradient(1px 1px at 50% 50%, #00bfff, transparent),
        radial-gradient(1px 1px at 80% 10%, #ff1493, transparent);
    background-size: 200% 200%;
    animation: stars-move 20s linear infinite;
    opacity: 0.6;
}

@keyframes stars-move {
    0% {
        background-position: 0% 0%;
    }

    100% {
        background-position: 100% 100%;
    }
}

.content-wrapper {
    position: relative;
    z-index: 1;
    max-width: 800px;
    width: 100%;
    text-align: center;
}

.header-section {
    margin-bottom: 3rem;
}

.title-wrapper {
    position: relative;
    display: inline-block;
    margin-bottom: 1.5rem;
}

.main-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 4.5rem;
    font-weight: 900;
    line-height: 1.1;
    margin: 0;
    position: relative;
    z-index: 2;
}

.title-line {
    display: block;
    background: linear-gradient(135deg, #8a2be2 0%, #00bfff 50%, #ff1493 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 40px rgba(138, 43, 226, 0.5);
    animation: title-glow 3s ease-in-out infinite;
}

.title-line:first-child {
    animation-delay: 0s;
}

.title-line:last-child {
    animation-delay: 0.5s;
}

@keyframes title-glow {

    0%,
    100% {
        filter: brightness(1) drop-shadow(0 0 20px rgba(138, 43, 226, 0.5));
    }

    50% {
        filter: brightness(1.3) drop-shadow(0 0 40px rgba(0, 191, 255, 0.8));
    }
}

.title-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 120%;
    height: 120%;
    background: radial-gradient(circle, rgba(138, 43, 226, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    animation: pulse-glow 2s ease-in-out infinite;
    z-index: 1;
}

@keyframes pulse-glow {

    0%,
    100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 0.5;
    }

    50% {
        transform: translate(-50%, -50%) scale(1.2);
        opacity: 0.8;
    }
}

.subtitle {
    font-size: 1.4rem;
    color: #b0b0b0;
    font-weight: 400;
    letter-spacing: 1px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.rules-section {
    margin-bottom: 3rem;
}

.rules-card {
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    border: 2px solid rgba(138, 43, 226, 0.3);
    border-radius: 20px;
    padding: 2.5rem;
    box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.3),
        inset 0 0 40px rgba(138, 43, 226, 0.1);
}

.rules-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.8rem;
    font-weight: 700;
    color: #00bfff;
    margin-bottom: 1.5rem;
    text-shadow: 0 0 20px rgba(0, 191, 255, 0.5);
    letter-spacing: 2px;
}

.rules-list {
    list-style: none;
    padding: 0;
    margin: 0;
    text-align: left;
}

.rule-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    margin-bottom: 0.8rem;
    background: rgba(138, 43, 226, 0.1);
    border-left: 3px solid #8a2be2;
    border-radius: 8px;
    font-size: 1.1rem;
    color: #e0e0e0;
    transition: all 0.3s;
}

.rule-item:hover {
    background: rgba(138, 43, 226, 0.2);
    transform: translateX(5px);
    box-shadow: 0 4px 15px rgba(138, 43, 226, 0.3);
}

.rule-icon {
    font-size: 1.5rem;
    filter: drop-shadow(0 0 5px rgba(138, 43, 226, 0.8));
}

.start-button {
    position: relative;
    background: linear-gradient(135deg, #8a2be2 0%, #00bfff 100%);
    border: none;
    border-radius: 50px;
    padding: 1.5rem 4rem;
    font-size: 1.5rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    color: #fff;
    cursor: pointer;
    overflow: hidden;
    transition: all 0.3s;
    box-shadow:
        0 8px 30px rgba(138, 43, 226, 0.4),
        0 0 50px rgba(0, 191, 255, 0.2);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin: 2rem 0;
}

.start-button:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow:
        0 12px 40px rgba(138, 43, 226, 0.6),
        0 0 70px rgba(0, 191, 255, 0.4);
}

.start-button:active {
    transform: translateY(-1px) scale(1.02);
}

.button-text {
    position: relative;
    z-index: 2;
}

.button-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    transition: width 0.6s, height 0.6s;
}

.start-button:hover .button-glow {
    width: 300px;
    height: 300px;
}

.button-shine {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg,
            transparent 30%,
            rgba(255, 255, 255, 0.3) 50%,
            transparent 70%);
    transform: rotate(45deg);
    animation: shine 3s infinite;
}

@keyframes shine {
    0% {
        transform: translateX(-100%) translateY(-100%) rotate(45deg);
    }

    100% {
        transform: translateX(100%) translateY(100%) rotate(45deg);
    }
}

.footer-section {
    margin-top: 3rem;
}

.footer-text {
    color: #666;
    font-size: 0.9rem;
    letter-spacing: 1px;
}

@media (max-width: 768px) {
    .main-title {
        font-size: 2.8rem;
    }

    .subtitle {
        font-size: 1.1rem;
    }

    .rules-card {
        padding: 1.5rem;
    }

    .rule-item {
        font-size: 1rem;
        padding: 0.8rem;
    }

    .start-button {
        padding: 1.2rem 2.5rem;
        font-size: 1.2rem;
    }
}
</style>