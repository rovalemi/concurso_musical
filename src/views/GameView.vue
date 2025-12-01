<template>
    <div class="game">
        <div v-if="!gameStarted" class="name-screen">
            <h2>Introduce tu nombre</h2>
            <input v-model="playerName" @keyup.enter="startGame" placeholder="Tu nombre..." autofocus />
            <button @click="startGame">Comenzar</button>
        </div>

        <div v-else-if="!gameStore.isGameOver" class="game-screen">
            <div class="game-header">
                <div class="player-info">
                    <span>👤 {{ gameStore.playerName }}</span>
                    <span>🎯 {{ gameStore.currentScore }} pts</span>
                    <span>📊 {{ currentQuestionIndex + 1 }}/{{ questions.length }}</span>
                </div>
                <!-- <button @click="playCurrentSong" class="replay-btn" :disabled="!audioReady && !answered">
                    🔊 Reproducir audio
                </button> -->
            </div>

            <div class="question-card">
                <h3>{{ currentQuestion.question }}</h3>

                <div class="audio-info">
                    <p>🎵 Escuchando fragmento de 5 segundos...</p>
                    <div class="audio-controls">
                        <button @click="playCurrentSong" class="audio-btn">
                            🔄 Repetir audio
                        </button>
                    </div>
                </div>

                <div class="answers">
                    <button v-for="(answer, index) in currentQuestion.answers" :key="index" @click="selectAnswer(index)"
                        :disabled="!audioReady || answered" :class="{
                            'correct': answered && index === currentQuestion.correctAnswer,
                            'incorrect': answered && index === selectedAnswer && index !== currentQuestion.correctAnswer,
                            'disabled': !audioReady || answered
                        }">
                        {{ answer }}
                    </button>
                </div>

                <div v-if="feedback" class="feedback" :class="feedbackType">
                    {{ feedback }}
                </div>
            </div>
        </div>

        <div v-else class="results-screen">
            <h2>🎉 ¡Juego Terminado!</h2>

            <div class="results">
                <div class="result-item">
                    <span class="label">Puntuación:</span>
                    <span class="value">{{ gameStore.currentScore }} pts</span>
                </div>
                <div class="result-item">
                    <span class="label">Aciertos:</span>
                    <span class="value">{{ gameStore.correctAnswers }}/{{ gameStore.totalQuestions }}</span>
                </div>
                <div class="result-item">
                    <span class="label">Precisión:</span>
                    <span class="value">{{ gameStore.accuracy }}%</span>
                </div>
            </div>

            <div class="result-message">
                {{ getResultMessage() }}
            </div>

            <div v-if="playerRank" class="rank-position">
                <p class="rank-text">🏆 Has quedado en la posición <strong>#{{ playerRank }}</strong></p>
            </div>
            <div v-else class="rank-position">
                <p class="rank-text">📊 No has llegado al TOP 10. ¡Sigue intentando para entrar entre los diez mejores!
                </p>
            </div>

            <button @click="playAgain" class="play-again-btn">
                🔄 Jugar de nuevo
            </button>
            <RouterLink to="/ranking" class="ranking-btn">
                🏆 Ver Ranking
            </RouterLink>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useGameStore } from '@/stores/gameStore'
import { getRandomQuestions } from '@/data/questions'
import { Howl } from 'howler'

const router = useRouter()
const gameStore = useGameStore()

const playerName = ref('')
const gameStarted = ref(false)
const questions = ref([])
const currentQuestionIndex = ref(0)
const answered = ref(false)
const selectedAnswer = ref(null)
const feedback = ref('')
const feedbackType = ref('')
const sound = ref(null)
const questionTimeout = ref(null)
const audioReady = ref(false)
const playerRank = ref(null)

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])

function startGame() {
    if (!playerName.value.trim()) {
        alert('Por favor introduce tu nombre')
        return
    }

    gameStore.setPlayerName(playerName.value)
    questions.value = getRandomQuestions(10)
    gameStarted.value = true
    playCurrentSong()
}

function playCurrentSong() {
    if (sound.value) {
        sound.value.stop()
        sound.value.unload()
    }
    if (questionTimeout.value) {
        clearTimeout(questionTimeout.value)
    }

    audioReady.value = false
    answered.value = false
    selectedAnswer.value = null
    feedback.value = ''
    feedbackType.value = ''

    const audioUrl = currentQuestion.value.audioUrl

    sound.value = new Howl({
        src: [audioUrl],
        html5: true,
        preload: true,
        volume: 1.0,
        onload: () => {
            const duration = sound.value.duration()
            if (duration > 5) {
                const maxStart = Math.max(0, duration - 5)
                const randomStart = Math.random() * maxStart
                sound.value.seek(randomStart)
                sound.value.play()
                audioReady.value = true
                gameStore.addTime(5)

                questionTimeout.value = setTimeout(() => {
                    if (!answered.value) {
                        answered.value = true
                        feedback.value = '⏱️ No has contestado a tiempo'
                        feedbackType.value = 'timeout'
                        setTimeout(nextQuestion, 2000)
                    }
                }, 5000)
            } else if (duration > 0) {
                sound.value.seek(0)
                sound.value.play()
                audioReady.value = true
                gameStore.addTime(duration)

                questionTimeout.value = setTimeout(() => {
                    if (!answered.value) {
                        answered.value = true
                        feedback.value = '⏱️ No has contestado a tiempo'
                        feedbackType.value = 'timeout'
                        setTimeout(nextQuestion, 2000)
                    }
                }, duration * 1000)
            }
        },
        onloaderror: (id, error) => {
            console.error('Error cargando audio:', error, audioUrl)
            feedback.value = '❌ Error cargando audio. Pasando a la siguiente pregunta...'
            feedbackType.value = 'error'
            audioReady.value = true
            setTimeout(nextQuestion, 2000)
        },
        onplayerror: (id, error) => {
            console.error('Error reproduciendo audio:', error)
            sound.value.once('unlock', () => {
                const duration = sound.value.duration()
                if (duration > 5) {
                    const maxStart = Math.max(0, duration - 5)
                    const randomStart = Math.random() * maxStart
                    sound.value.seek(randomStart)
                    sound.value.play()
                    audioReady.value = true
                    gameStore.addTime(5)
                    questionTimeout.value = setTimeout(() => {
                        if (!answered.value) {
                            answered.value = true
                            feedback.value = '⏱️ No has contestado a tiempo'
                            feedbackType.value = 'timeout'
                            setTimeout(nextQuestion, 2000)
                        }
                    }, 5000)
                }
            })
        }
    })
}

function selectAnswer(index) {
    if (answered.value) return

    answered.value = true
    selectedAnswer.value = index

    if (sound.value) sound.value.stop()
    if (questionTimeout.value) clearTimeout(questionTimeout.value)

    if (index === currentQuestion.value.correctAnswer) {
        gameStore.addPoints(10)
        feedback.value = '✅ ¡Correcto! +10 puntos'
        feedbackType.value = 'correct'
    } else {
        gameStore.subtractPoints(5)
        feedback.value = '❌ Has fallado. -5 puntos'
        feedbackType.value = 'incorrect'
    }

    setTimeout(nextQuestion, 2000)
}

function nextQuestion() {
    if (currentQuestionIndex.value < questions.value.length - 1) {
        currentQuestionIndex.value++
        answered.value = false
        selectedAnswer.value = null
        feedback.value = ''
        playCurrentSong()
    } else {
        endGame()
    }
}

function endGame() {
    if (sound.value) sound.value.stop()
    gameStore.setGameOver(true)
    gameStore.saveScore()
    setTimeout(() => {
        const sortedRankings = [...gameStore.rankings].sort((a, b) => {
            if (b.score === a.score) {
                return a.totalTime - b.totalTime
            }
            return b.score - a.score
        })
        const playerEntries = sortedRankings
            .map((r, idx) => ({ ...r, originalIndex: idx }))
            .filter(r => r.name === gameStore.playerName && r.score === gameStore.currentScore)

        if (playerEntries.length > 0) {
            const mostRecent = playerEntries.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
            const rankIndex = sortedRankings.findIndex(r =>
                r.name === mostRecent.name &&
                r.score === mostRecent.score &&
                r.date === mostRecent.date
            )
            playerRank.value = rankIndex !== -1 && rankIndex < 10 ? rankIndex + 1 : null
        } else {
            playerRank.value = null
        }
    }, 100)
}

function getResultMessage() {
    const accuracy = gameStore.accuracy
    if (accuracy >= 80) return '🏆 ¡Excelente! Eres un experto musical'
    if (accuracy >= 60) return '👏 ¡Muy bien! Buen conocimiento musical'
    if (accuracy >= 40) return '👍 No está mal, sigue practicando'
    return '📚 Necesitas escuchar más música'
}

function playAgain() {
    gameStore.resetGame()
    router.go(0)
}

onUnmounted(() => {
    if (sound.value) sound.value.stop()
    if (questionTimeout.value) clearTimeout(questionTimeout.value)
})
</script>

<style scoped>
.game {
    padding: 2rem 1rem;
    min-height: calc(100vh - 90px);
    position: relative;
}

.name-screen {
    text-align: center;
    padding: 4rem 1rem;
    max-width: 500px;
    margin: 0 auto;
}

.name-screen h2 {
    font-family: 'Orbitron', sans-serif;
    font-size: 2.5rem;
    margin-bottom: 2.5rem;
    background: linear-gradient(135deg, #8a2be2 0%, #00bfff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 30px rgba(138, 43, 226, 0.5);
}

.name-screen input {
    padding: 1.2rem;
    font-size: 1.2rem;
    width: 100%;
    max-width: 400px;
    border: 2px solid rgba(138, 43, 226, 0.5);
    border-radius: 15px;
    background: rgba(20, 25, 50, 0.8);
    color: #fff;
    margin-bottom: 1.5rem;
    font-family: 'Rajdhani', sans-serif;
    transition: all 0.3s;
}

.name-screen input:focus {
    outline: none;
    border-color: #8a2be2;
    box-shadow: 0 0 20px rgba(138, 43, 226, 0.5);
    background: rgba(20, 25, 50, 0.95);
}

.name-screen button {
    padding: 1.2rem 3.5rem;
    font-size: 1.2rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    background: linear-gradient(135deg, #8a2be2 0%, #00bfff 100%);
    color: white;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 8px 30px rgba(138, 43, 226, 0.4);
    letter-spacing: 1px;
    text-transform: uppercase;
}

.name-screen button:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(138, 43, 226, 0.6);
}

.game-header {
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    padding: 1.5rem;
    border-radius: 15px;
    margin-bottom: 2rem;
    border: 2px solid rgba(138, 43, 226, 0.3);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.player-info {
    display: flex;
    justify-content: space-around;
    font-size: 1.2rem;
    font-weight: 600;
    color: #e0e0e0;
    flex-wrap: wrap;
    gap: 1rem;
}

.player-info span {
    padding: 0.5rem 1rem;
    background: rgba(138, 43, 226, 0.2);
    border-radius: 10px;
    border: 1px solid rgba(138, 43, 226, 0.4);
}

.question-card {
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    padding: 2.5rem;
    border-radius: 20px;
    max-width: 900px;
    margin: 0 auto;
    border: 2px solid rgba(138, 43, 226, 0.3);
    box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.3),
        inset 0 0 40px rgba(138, 43, 226, 0.1);
}

.question-card h3 {
    font-family: 'Orbitron', sans-serif;
    font-size: 2rem;
    margin-bottom: 2rem;
    color: #00bfff;
    text-align: center;
    text-shadow: 0 0 20px rgba(0, 191, 255, 0.5);
    letter-spacing: 1px;
}

.answers {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.2rem;
    margin-bottom: 1.5rem;
}

.answers button {
    padding: 1.5rem;
    font-size: 1.1rem;
    font-weight: 600;
    font-family: 'Rajdhani', sans-serif;
    background: rgba(138, 43, 226, 0.2);
    color: #e0e0e0;
    border: 2px solid rgba(138, 43, 226, 0.4);
    border-radius: 15px;
    cursor: pointer;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
}

.answers button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s;
}

.answers button:hover:not(.disabled)::before {
    left: 100%;
}

.answers button:hover:not(.disabled) {
    background: rgba(138, 43, 226, 0.4);
    border-color: #8a2be2;
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 8px 25px rgba(138, 43, 226, 0.5);
}

.answers button.correct {
    background: linear-gradient(135deg, #00ff88, #00cc6a);
    border-color: #00ff88;
    color: #0a0e27;
    box-shadow: 0 0 30px rgba(0, 255, 136, 0.6);
}

.answers button.incorrect {
    background: linear-gradient(135deg, #ff3366, #cc0033);
    border-color: #ff3366;
    color: #fff;
    box-shadow: 0 0 30px rgba(255, 51, 102, 0.6);
}

.answers button.disabled {
    cursor: not-allowed;
    opacity: 0.5;
}

.feedback {
    text-align: center;
    padding: 1.2rem;
    font-size: 1.4rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    border-radius: 15px;
    margin-top: 1.5rem;
    letter-spacing: 1px;
}

.feedback.correct {
    background: rgba(0, 255, 136, 0.2);
    color: #00ff88;
    border: 2px solid rgba(0, 255, 136, 0.5);
    box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
}

.feedback.incorrect {
    background: rgba(255, 51, 102, 0.2);
    color: #ff3366;
    border: 2px solid rgba(255, 51, 102, 0.5);
    box-shadow: 0 0 20px rgba(255, 51, 102, 0.3);
}

.feedback.timeout {
    background: rgba(255, 193, 7, 0.2);
    color: #ffc107;
    border: 2px solid rgba(255, 193, 7, 0.5);
    box-shadow: 0 0 20px rgba(255, 193, 7, 0.3);
}

.replay-btn,
.audio-btn {
    padding: 0.8rem 1.5rem;
    background: linear-gradient(135deg, #8a2be2, #00bfff);
    color: white;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    font-family: 'Rajdhani', sans-serif;
    transition: all 0.3s;
    box-shadow: 0 4px 15px rgba(138, 43, 226, 0.4);
}

.replay-btn:hover:not(:disabled),
.audio-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(138, 43, 226, 0.6);
}

.replay-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.audio-info {
    background: rgba(138, 43, 226, 0.15);
    padding: 1.5rem;
    border-radius: 15px;
    margin: 1.5rem 0;
    text-align: center;
    border: 1px solid rgba(138, 43, 226, 0.3);
}

.audio-info p {
    font-size: 1.2rem;
    color: #00bfff;
    margin-bottom: 1rem;
    font-weight: 600;
}

.audio-controls {
    margin-top: 1rem;
}

.results-screen {
    text-align: center;
    padding: 3rem 1rem;
    max-width: 700px;
    margin: 0 auto;
}

.results-screen h2 {
    font-family: 'Orbitron', sans-serif;
    font-size: 3.5rem;
    margin-bottom: 2.5rem;
    background: linear-gradient(135deg, #8a2be2 0%, #00bfff 50%, #ff1493 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 40px rgba(138, 43, 226, 0.5);
}

.results {
    background: rgba(20, 25, 50, 0.6);
    backdrop-filter: blur(10px);
    padding: 2.5rem;
    border-radius: 20px;
    max-width: 600px;
    margin: 2rem auto;
    border: 2px solid rgba(138, 43, 226, 0.3);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.result-item {
    display: flex;
    justify-content: space-between;
    font-size: 1.4rem;
    margin: 1.2rem 0;
    padding: 1.2rem;
    background: rgba(138, 43, 226, 0.2);
    border-radius: 12px;
    border: 1px solid rgba(138, 43, 226, 0.4);
}

.result-item .label {
    color: #b0b0b0;
    font-weight: 600;
}

.result-item .value {
    color: #00bfff;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    text-shadow: 0 0 10px rgba(0, 191, 255, 0.5);
}

.result-message {
    font-size: 1.8rem;
    margin: 2.5rem 0;
    color: #00bfff;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    text-shadow: 0 0 20px rgba(0, 191, 255, 0.5);
}

.play-again-btn,
.ranking-btn {
    display: inline-block;
    margin: 0.8rem;
    padding: 1.2rem 2.5rem;
    font-size: 1.2rem;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.3s;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.play-again-btn {
    background: linear-gradient(135deg, #8a2be2, #00bfff);
    color: white;
    box-shadow: 0 8px 30px rgba(138, 43, 226, 0.4);
}

.play-again-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(138, 43, 226, 0.6);
}

.ranking-btn {
    background: linear-gradient(135deg, #00bfff, #ff1493);
    color: white;
    box-shadow: 0 8px 30px rgba(0, 191, 255, 0.4);
}

.ranking-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(0, 191, 255, 0.6);
}

.rank-position {
    margin: 2.5rem 0;
    padding: 2rem;
    background: rgba(138, 43, 226, 0.15);
    border-radius: 15px;
    border: 2px solid rgba(138, 43, 226, 0.5);
    box-shadow: 0 0 30px rgba(138, 43, 226, 0.3);
}

.rank-text {
    font-size: 1.5rem;
    color: #00bfff;
    font-weight: 700;
    font-family: 'Orbitron', sans-serif;
}

.rank-text strong {
    font-size: 2rem;
    color: #ff1493;
    text-shadow: 0 0 20px rgba(255, 20, 147, 0.6);
}

@media (max-width: 768px) {
    .answers {
        grid-template-columns: 1fr;
    }

    .name-screen h2 {
        font-size: 2rem;
    }

    .results-screen h2 {
        font-size: 2.5rem;
    }

    .player-info {
        flex-direction: column;
        align-items: center;
    }
}
</style>