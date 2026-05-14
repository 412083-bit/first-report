document.addEventListener('DOMContentLoaded', function() {
    // 預設單字數據
    const defaultWords = [
        {
            english: 'apple',
            chinese: '蘋果',
            partOfSpeech: '名詞',
            example: 'I eat an apple every day.',
            etymology: '來自古英語 "æppel"，源自拉丁語 "mālum"。'
        },
        {
            english: 'book',
            chinese: '書',
            partOfSpeech: '名詞',
            example: 'I read a book before bed.',
            etymology: '來自古英語 "bōc"。'
        },
        {
            english: 'run',
            chinese: '跑',
            partOfSpeech: '動詞',
            example: 'He likes to run in the park.',
            etymology: '來自古英語 "rinnan"。'
        },
        {
            english: 'happy',
            chinese: '快樂的',
            partOfSpeech: '形容詞',
            example: 'She is very happy today.',
            etymology: '來自古英語 "hæppy"。'
        },
        {
            english: 'school',
            chinese: '學校',
            partOfSpeech: '名詞',
            example: 'I go to school every morning.',
            etymology: '來自拉丁語 "schola"。'
        },
        {
            english: 'friend',
            chinese: '朋友',
            partOfSpeech: '名詞',
            example: 'My best friend is Tom.',
            etymology: '來自古英語 "frēond"。'
        },
        {
            english: 'water',
            chinese: '水',
            partOfSpeech: '名詞',
            example: 'I drink water every day.',
            etymology: '來自古英語 "wæter"。'
        },
        {
            english: 'play',
            chinese: '玩',
            partOfSpeech: '動詞',
            example: 'Children like to play games.',
            etymology: '來自古英語 "plegian"。'
        },
        {
            english: 'big',
            chinese: '大的',
            partOfSpeech: '形容詞',
            example: 'This house is very big.',
            etymology: '來自古英語 "bīg"。'
        },
        {
            english: 'time',
            chinese: '時間',
            partOfSpeech: '名詞',
            example: 'What time is it now?',
            etymology: '來自古英語 "tīma"。'
        }
    ];

    // 從localStorage載入單字，如果沒有則使用預設
    let words = JSON.parse(localStorage.getItem('vocabularyWords')) || defaultWords;
    let currentIndex = 0;

    const card = document.getElementById('card');
    const flipBtn = document.getElementById('flipBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const wordCounter = document.getElementById('wordCounter');

    // 更新卡片內容
    function updateCard() {
        const word = words[currentIndex];
        document.getElementById('englishWord').textContent = word.english;
        document.getElementById('chineseWord').textContent = word.chinese;
        document.getElementById('example').textContent = `例句：${word.example}`;
        document.getElementById('etymology').textContent = `字根分析：${word.etymology}`;
        wordCounter.textContent = `${currentIndex + 1} / ${words.length}`;
        // 重置為正面
        document.getElementById('page').classList.remove('flipped');
    }

    // 翻轉頁面
    document.getElementById('page').addEventListener('click', function() {
        this.classList.toggle('flipped');
    });

    // 上一單字
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + words.length) % words.length;
        updateCard();
    });

    // 下一單字
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % words.length;
        updateCard();
    });

    // 初始化
    updateCard();

    // 儲存到localStorage的函數
    window.saveWords = function(newWords) {
        words = newWords;
        localStorage.setItem('vocabularyWords', JSON.stringify(words));
        updateCard();
    };
});