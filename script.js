document.addEventListener('DOMContentLoaded',()=>{
    const startButton=document.getElementById('start-btn')
    const nextButton=document.getElementById('next-btn')
    const questionContainerElement=document.getElementById('question-container')
    const questionElement=document.getElementById('question-text')
    const answerButtonsElement=document.getElementById('answer-buttons')
    const resultsContainer=document.getElementById('results-container')
    const progressContainer=document.getElementById('progress-container')
    const progressBar=document.getElementById('progress-bar')
    const timerContainer=document.getElementById('timer-container')
    const timerElement=document.getElementById('timer')

    let shuffledQuestions,currentQuestionIndex
    let score=0
    let timerInterval
    let highScore = localStorage.getItem('quizHighScore') || 0;
    const TIME_LIMIT=15

    const questions=[
        {
            question:'What is 2 + 2 ?',
            answers:[
                {text:'4',correct:true},
                {text:'22',correct:false},
                {text:'5',correct:false},
                {text:'3',correct:false}
            ]
        },
        {
            question: 'Which planet is known as the Red Planet?',
            answers: [
                { text: 'Earth', correct: false },
                { text: 'Mars', correct: true },
                { text: 'Jupiter', correct: false },
                { text: 'Venus', correct: false }
            ]
        },
        {
            question: 'What is the capital of India?',
            answers: [
                { text: 'Goa', correct: false },
                { text: 'Bengaluru', correct: false },
                { text: 'New Delhi', correct: true },
                { text: 'Chennai', correct: false }
            ]
        },
        {
            question: 'How many continents are there?',
            answers: [
                { text: '5', correct: false },
                { text: '6', correct: false },
                { text: '8', correct: false },
                { text: '7', correct: true }
            ]
        }
    ];

    startButton.addEventListener('click',startQuiz)
    nextButton.addEventListener('click',()=>{
        currentQuestionIndex++
        setNextQuestion()
    })

    function startQuiz(){
        startButton.classList.add('hidden')
        resultsContainer.classList.add('hidden')
        progressContainer.classList.remove('hidden')
        timerContainer.classList.remove('hidden')
        questionContainerElement.classList.remove('hidden')

        shuffledQuestions=questions.sort(()=>Math.random()-0.5)
        currentQuestionIndex=0
        score=0
        setNextQuestion()
    }

    function setNextQuestion(){
        resetState()
        if(currentQuestionIndex<shuffledQuestions.length){
            showQuestion(shuffledQuestions[currentQuestionIndex])
            updateProgressBar()
            startTimer()
        }
        else{
            endQuiz()
        }
    }

    function resetState(){
        clearStatusClass(document.body)
        nextButton.classList.add('hidden')
        clearInterval(timerInterval)
        timerElement.innerText=TIME_LIMIT
        while(answerButtonsElement.firstChild){
            answerButtonsElement.removeChild(answerButtonsElement.firstChild)
        }
    }

    function showQuestion(question){
        questionElement.innerText=question.question
        question.answers.forEach(answer => {
            const button=document.createElement('button')
            button.innerText=answer.text
            button.classList.add('btn')
            if(answer.correct){
                button.dataset.correct=answer.correct
            }
            button.addEventListener('click',selectAnswer)
            answerButtonsElement.appendChild(button)
        });
    }

    function updateProgressBar(){
        const progressPercentage=((currentQuestionIndex + 1)/questions.length)*100
        progressBar.style.width=`${progressPercentage}%`
    }

    function startTimer(){
        let time=TIME_LIMIT
        timerElement.innerText=time
        timerInterval=setInterval(()=>{
            time--;
            timerElement.innerText = time;
            if(time<=0){
                clearInterval(timerInterval)
                Array.from(answerButtonsElement.children).forEach(button=>{
                    if(button.dataset.correct==="true")setNextQuestion(button,true)
                    button.disabled=true
                })

                if(shuffledQuestions.length>currentQuestionIndex+1){
                    nextButton.classList.remove('hidden')
                }else{
                    // It was the last question, end the quiz
                    setTimeout(endQuiz,1000)
                }
            }
        },1000)
    }

    function endQuiz(){
        clearInterval(timerInterval)
        progressBar.style.width='100%'
        questionContainerElement.classList.add('hidden')
        timerContainer.classList.add('hidden')

        // Check for new high score
        if(score>highScore){
            highScore=score
            localStorage.setItem('quizHighScore',highScore)
        }
        resultsContainer.innerHTML=`
            You scored ${score} out of ${questions.length}!<br>
            High Score: ${highScore}
        `
        resultsContainer.classList.remove('hidden')
        startButton.innerText='Restart'
        startButton.classList.remove('hidden')
        nextButton.classList.add('hidden')
    }

    function clearStatusClass(element){
        element.classList.remove('correct')
        element.classList.remove('incorrect')
    }

    function selectAnswer(e){
        clearInterval(timerInterval)
        const selectedButton=e.target
        const correct=selectedButton.dataset.correct==='true'

        if(correct){
            score++;
        }

        setStatusClass(selectedButton,correct)
        Array.from(answerButtonsElement.children).forEach(button=>{
            if(button.dataset.correct==='true'){
                setStatusClass(button,true)
            }
            button.disabled=true
        })

        if(shuffledQuestions.length>currentQuestionIndex+1){
            nextButton.classList.remove('hidden')
        }else{
            setTimeout(endQuiz,1000)
        }
    }

    function setStatusClass(element,correct){
        clearStatusClass(element)
        if(correct){
            element.classList.add('correct')
        }else{
            element.classList.add('incorrect')
        }
    }

    
})