<script setup>
import { onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';

const router = useRouter()
const gameStore = useGameStore()

const showResults = computed(() => gameStore.isGameOver)
const currentPlayerRank = computed(() => {
    const index = gameStore.topTen.findIndex(r =>
        r.name === gameStore.playerName &&
        r.score === gameStore.currentScore
    )
    return index !== -1 ? index + 1 : null
})

function playAgain() {
    gameStore.resetGame()
    router.push('/game')
}

function goHome() {
    gameStore.resetGame()
    router.push('/')
}

onMounted(() => {
    gameStore.loadRankings()
})
</script>

<template>
    <div class="ranking">
        <h1>🏆 Ranking</h1>

        <div v-if="showResults" class="results">
            <h2>¡Juego terminado!</h2>
            <div class="stats">
                <div class="stat">
                    <span class="label">Puntuación:</span>
                    <span class="value">{{ gameStore.currentScore }} pts</span>
                </div>
                <div class="stat">
                    <span class="label">Precisión:</span>
                    <span class="value">{{ gameStore.accuracy }}%</span>
                </div>
                <div class="stat">
                    <span class="label">Aciertos:</span>
                    <span class="value">{{ gameStore.correctAnswers }}/{{ gameStore.totalQuestions }}</span>
                </div>
            </div>

            <div v-if="currentPlayerRank" class="rank-message">
                🎉 ¡Estás en la posición #{{ currentPlayerRank }}!
            </div>
            <div v-else class="rank-message no-rank">
                Sigue intentando para entrar en el TOP 10
            </div>

            <button @click="playAgain" class="play-again-btn">JUGAR DE NUEVO</button>
        </div>

        <div v-if="gameStore.topTen.length > 0" class="ranking-table">
            <h2>🏅 TOP 10</h2>
            <table>
                <thead>
                    <tr>
                        <th>Pos</th>
                        <th>Jugador</th>
                        <th>Puntos</th>
                        <th>Precisión</th>
                        <th>Fecha</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(rank, index) in gameStore.topTen" :key="index"
                        :class="{ 'current-player': showResults && rank.name === gameStore.playerName && rank.score === gameStore.currentScore }">
                        <td>
                            <span v-if="index === 0">👑</span>
                            <span v-else-if="index === 1">🥈</span>
                            <span v-else-if="index === 2">🥉</span>
                            <span v-else>{{ index + 1 }}</span>
                        </td>
                        <td>{{ rank.name }}</td>
                        <td>{{ rank.score }}</td>
                        <td>{{ rank.accuracy }}%</td>
                        <td>{{ new Date(rank.date).toLocaleDateString() }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div v-else class="no-rankings">
            <p>😢 Aún no hay puntuaciones.</p>
            <p>¡Sé el primero en jugar!</p>
            <button @click="goHome" class="home-btn">IR AL INICIO</button>
        </div>
    </div>
</template>


<style scoped>
.ranking {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1rem;
    min-height: calc(100vh - 90px);
}

h1 {
    font-family: 'Orbitron', sans-serif;
    text-align: center;
    font-size: 3.5rem;
    margin-bottom: 3rem;
    background: linear-gradient(135deg, #8a2be2 0%, #00bfff 50%, #ff1493 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 40px rgba(138, 43, 226, 0.5);
    letter-spacing: 3px;
}

.results {
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    padding: 2.5rem;
    border-radius: 20px;
    margin-bottom: 2.5rem;
    text-align: center;
    border: 2px solid rgba(138, 43, 226, 0.3);
    box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.3),
        inset 0 0 40px rgba(138, 43, 226, 0.1);
}

.results h2 {
    font-family: 'Orbitron', sans-serif;
    font-size: 2.5rem;
    margin-bottom: 2rem;
    color: #00bfff;
    text-shadow: 0 0 20px rgba(0, 191, 255, 0.5);
    letter-spacing: 2px;
}

.stats {
    display: flex;
    justify-content: space-around;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;
}

.stat {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    padding: 1.2rem;
    background: rgba(138, 43, 226, 0.2);
    border-radius: 12px;
    border: 1px solid rgba(138, 43, 226, 0.4);
    min-width: 150px;
}

.stat .label {
    font-size: 1rem;
    color: #b0b0b0;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.stat .value {
    font-size: 2rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    color: #00bfff;
    text-shadow: 0 0 15px rgba(0, 191, 255, 0.5);
}

.rank-message {
    font-size: 1.5rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    color: #00ff88;
    margin-bottom: 2rem;
    text-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
    letter-spacing: 1px;
}

.rank-message.no-rank {
    color: #ffc107;
    text-shadow: 0 0 20px rgba(255, 193, 7, 0.5);
}

.play-again-btn {
    background: linear-gradient(135deg, #8a2be2, #00bfff);
    color: white;
    border: none;
    padding: 1.2rem 2.5rem;
    font-size: 1.2rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 8px 30px rgba(138, 43, 226, 0.4);
    letter-spacing: 1px;
    text-transform: uppercase;
}

.play-again-btn:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 12px 40px rgba(138, 43, 226, 0.6);
}

.ranking-table {
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    padding: 2.5rem;
    border-radius: 20px;
    border: 2px solid rgba(138, 43, 226, 0.3);
    box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.3),
        inset 0 0 40px rgba(138, 43, 226, 0.1);
}

.ranking-table h2 {
    font-family: 'Orbitron', sans-serif;
    text-align: center;
    margin-bottom: 2rem;
    color: #00bfff;
    font-size: 2rem;
    text-shadow: 0 0 20px rgba(0, 191, 255, 0.5);
    letter-spacing: 2px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

thead {
    background: linear-gradient(135deg, rgba(138, 43, 226, 0.4), rgba(0, 191, 255, 0.4));
    border-radius: 10px;
}

th {
    padding: 1.2rem;
    text-align: center;
    color: #fff;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    letter-spacing: 1px;
    text-transform: uppercase;
    font-size: 0.9rem;
    border-bottom: 2px solid rgba(138, 43, 226, 0.5);
}

td {
    padding: 1.2rem;
    text-align: center;
    color: #e0e0e0;
    font-weight: 600;
    font-size: 1.1rem;
}

tbody tr {
    border-bottom: 1px solid rgba(138, 43, 226, 0.2);
    transition: all 0.3s;
}

tbody tr:hover {
    background: rgba(138, 43, 226, 0.15);
    transform: scale(1.02);
}

.current-player {
    background: linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 191, 255, 0.2)) !important;
    border: 2px solid rgba(0, 255, 136, 0.5);
    font-weight: 700;
    color: #00ff88;
    box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
}

.current-player:hover {
    background: linear-gradient(135deg, rgba(0, 255, 136, 0.3), rgba(0, 191, 255, 0.3)) !important;
}

.no-rankings {
    text-align: center;
    padding: 4rem 2rem;
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    border: 2px solid rgba(138, 43, 226, 0.3);
}

.no-rankings p {
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    color: #b0b0b0;
    font-weight: 600;
}

.home-btn {
    background: linear-gradient(135deg, #8a2be2, #00bfff);
    color: white;
    border: none;
    padding: 1.2rem 2.5rem;
    font-size: 1.2rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 8px 30px rgba(138, 43, 226, 0.4);
    letter-spacing: 1px;
    text-transform: uppercase;
}

.home-btn:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 12px 40px rgba(138, 43, 226, 0.6);
}

@media (max-width: 768px) {
    h1 {
        font-size: 2.5rem;
    }

    .stats {
        flex-direction: column;
    }

    table {
        font-size: 0.9rem;
    }

    th,
    td {
        padding: 0.8rem 0.5rem;
    }
}
</style>