import { defineStore } from 'pinia'

export const useGameStore = defineStore('game', {
    /**
     * STATE
     */
    state: () => ({
        playerName: '',
        currentScore: 0,
        correctAnswers: 0,
        totalQuestions: 10,
        totalTime: 0,
        isGameOver: false,
        rankings: []
    }),
    /**
     * GETTERS
     */
    getters: {
        /** Calcula el procentaje */
        accuracy() {
            if (this.totalQuestions == 0) return 0
            return Math.round((this.correctAnswers / this.totalQuestions) * 100)
        },
        /** Calcula Top 10 */
        topTen() {
            return this.rankings
                .sort((a, b) => {
                    if (b.score === a.score) {
                        return a.totalTime - b.totalTime
                    }
                    return b.score - a.score
                })
                .slice(0, 10)
        }
    },
    /**
     * ACTIONS
     */
    actions: {
        /** Guarda nombre de jugador */
        setPlayerName(name) {
            this.playerName = name
        },
        /** Añade puntos cuando acierta */
        addPoints(points) {
            this.currentScore += points
            this.correctAnswers++
        },
        /** Resta puntos cuando falla */
        subtractPoints(points) {
            this.currentScore -= points
        },
        /** Acumula tiempo de escucha (desempate) */
        addTime(seconds) {
            this.totalTime += seconds
        },
        /** Marca juego como terminado o no */
        setGameOver(value) {
            this.isGameOver = value
        },
        /** Guardar puntuacion en ranking */
        saveScore() {
            /** Crear objeto con los datos de puntuacion */
            const newScore = {
                name: this.playerName,
                score: this.currentScore,
                accuracy: this.accuracy,
                date: new Date().toISOString(),
                totalTime: this.totalTime
            }
            /** Añadir al array de rankings */
            this.rankings.push(newScore)
            /** Guardar en localStorage */
            localStorage.setItem('rankings', JSON.stringify(this.rankings))
        },
        /** Carga los arankings guardados en localStorage */
        loadRankings() {
            const saved = localStorage.getItem('rankings')
            if (saved) {
                this.rankings = JSON.parse(saved)
            }
        },
        /** Reinicia valores de juego */
        resetGame() {
            this.currentScore = 0
            this.correctAnswers = 0
            this.totalTime = 0
            this.playerName = ''
            this.isGameOver = false
        }
    }
})