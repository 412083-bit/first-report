document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addWordForm');
    const wordList = document.getElementById('wordList');

    // 載入單字列表
    function loadWords() {
        const words = JSON.parse(localStorage.getItem('vocabularyWords')) || [];
        wordList.innerHTML = '';
        words.forEach((word, index) => {
            const wordItem = document.createElement('div');
            wordItem.className = 'word-item';
            wordItem.innerHTML = `
                <h3>${word.english} - ${word.chinese}</h3>
                <p>詞性: ${word.partOfSpeech}</p>
                <p>例句: ${word.example}</p>
                <p>字根分析: ${word.etymology}</p>
                <button onclick="deleteWord(${index})">刪除</button>
            `;
            wordList.appendChild(wordItem);
        });
    }

    // 添加新單字
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const newWord = {
            english: document.getElementById('english').value,
            chinese: document.getElementById('chinese').value,
            partOfSpeech: document.getElementById('partOfSpeech').value,
            example: document.getElementById('example').value,
            etymology: document.getElementById('etymology').value
        };

        const words = JSON.parse(localStorage.getItem('vocabularyWords')) || [];
        words.push(newWord);
        localStorage.setItem('vocabularyWords', JSON.stringify(words));

        // 清空表單
        form.reset();

        // 重新載入列表
        loadWords();

        alert('單字已添加！');
    });

    // 刪除單字
    window.deleteWord = function(index) {
        if (confirm('確定要刪除這個單字嗎？')) {
            const words = JSON.parse(localStorage.getItem('vocabularyWords')) || [];
            words.splice(index, 1);
            localStorage.setItem('vocabularyWords', JSON.stringify(words));
            loadWords();
        }
    };

    // 初始化載入
    loadWords();
});