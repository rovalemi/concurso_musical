/** Importar el archivo JSON con todas las preguntas */
import questionsData from './questions.json'

/** Mezcla un array de forma aleatoria */
function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5)
}

/** Mezcla las respuestas de una pregunta y actualiza el índice correcto */
function shuffleAnswers(question) {
    /** Crear copia del array de respuestas */
    const answers = [...question.answers]

    /** Guardar el texto de la respuesta correcta antes de mezclar */
    const correctAnswerText = answers[question.correctAnswer]

    /** Mezclar las respuestas */
    const shuffled = shuffleArray(answers)

    /** Encontrar nueva posición de la respuesta */
    const newCorrectIndex = shuffled.indexOf(correctAnswerText)

    /** Devolver neuva preguntas con respuestas mezcladas e índice actualizado */
    return {
        ...question,
        answers: shuffled,
        correctAnswer: newCorrectIndex
    }
}

/** Obtener numero aleatorio de preguntas */
export function getRandomQuestions(count = 10) {
    /** Mezclar todas las preguntas disponibles */
    const shuffledQuestions = shuffleArray(questionsData.questions)

    /** Tomar solo las primeras 'count' preguntas */
    const selectedQuestions = shuffledQuestions.slice(0, count)

    /** Mezclar las respuestas de cada pregunta seleccionada */
    return selectedQuestions.map(q => shuffleAnswers(q))
}

/** Exporta todas las preguntas sin modificar */
export const allQuestions = questionsData.questions