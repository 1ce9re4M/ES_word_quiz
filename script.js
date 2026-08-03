let currentQuestion; //今出題中の問題を保存しとく場所

function speakWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "es-ES"; //英語で読み上げる
    utterance.rate = 0.9; //音声速度
    speechSynthesis.speak(utterance);
}

function pickRandomQuestion(){
    //wordListからランダムに１つ選ぶ
    const correctIndex = Math.floor(Math.random() * wordList.length);
    const correctItem = wordList[correctIndex];

    //ダミー選択肢ランダムに２個選ぶ
    const wrongChoices = [];
    while (wrongChoices.length < 2) {
        const randomIndex = Math.floor(Math.random() * wordList.length);
        //すでに選んだ単語を除外
        if (randomIndex !== correctIndex && !wrongChoices.includes(randomIndex)) {
            wrongChoices.push(randomIndex);
        }
    }

    //選択しの配列(選択肢のみのリスト)を作る
    let choices = [
        correctItem.meaning,
        wordList[wrongChoices[0]].meaning,
        wordList[wrongChoices[1]].meaning
    ];

    //選択しをシャッフル
    choices = shuffle(choices);

    //正解を当てる
    const answerIndex = choices.indexOf(correctItem.meaning);

    return {
        word: correctItem.word,
        choices: choices,
        answer: answerIndex
    };
}

//配列をランダムに並び替える
function shuffle(array) {
    const newArray = [...array]; //元の配列を壊さないようにコピー
    for (let i = newArray.length -1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function showQuestion(){
    currentQuestion = pickRandomQuestion();

    document.getElementById("question-text").textContent = currentQuestion.word;
    speakWord(currentQuestion.word);    //問題表示で自動読み上げ

    const buttons = document.querySelectorAll(".choice-btn");
    buttons.forEach((btn, i) => {
        btn.querySelector(".choice-text").textContent = currentQuestion.choices[i];
        btn.classList.remove("correct", "incorrect");   //前の問題の色をリセット
    });

    //次へボタンをリセット（灰色、押せない状態に戻す）
    const nextBtn = document.getElementById("next-btn");
    nextBtn.classList.remove("active");
    nextBtn.classList.add("disabled");
}

showQuestion(); //ページを開いたら最初の１問を表示

const buttons = document.querySelectorAll(".choice-btn");

buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
        if (i === currentQuestion.answer){
            //正解を選んだとき→押したボタンを緑に
            btn.classList.add("correct");
        }else{
            //不正解をえらんだとき→押したボタンを赤、正解を緑に
            btn.classList.add("incorrect");
            buttons[currentQuestion.answer].classList.add("correct");
        }

        //次へボタンを押せるようにする
        const nextBtn = document.getElementById("next-btn");
        nextBtn.classList.remove("disabled");
        nextBtn.classList.add("active")
    });
});

document.getElementById("next-btn").addEventListener("click", () => {
    showQuestion(); //次の問題を表示
});

document.getElementById("speak-btn").addEventListener("click", () =>{
    speakWord(currentQuestion.word);    //ボタンを押したら読み上げ
});
