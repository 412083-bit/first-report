document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('addWordForm');
    const wordList = document.getElementById('wordList');
    const generateBtn = document.getElementById('generateEtymology');
    const etymologyInput = document.getElementById('etymology');
    const englishInput = document.getElementById('english');

    // 簡化的字根詞庫 - 只包含常用字根
    const etymologyDatabase = {
        'bio': '生命 (Greek: bios)',
        'graph': '寫、描寫 (Greek: graphein)',
        'phon': '聲音 (Greek: phone)',
        'port': '運輸、攜帶 (Latin: portare)',
        'scrib': '書寫 (Latin: scribere)',
        'script': '書寫 (Latin: scribere)',
        'spec': '看、觀察 (Latin: specere)',
        'struct': '構造、建造 (Latin: struere)',
        'dict': '說、講述 (Latin: dicere)',
        'ject': '投擲、扔 (Latin: jacere)',
        'mov': '移動 (Latin: movere)',
        'path': '感受、病 (Greek: pathos)',
        'log': '言論、學問 (Greek: logos)',
        'ped': '腳 (Latin: pes)',
        'form': '形式 (Latin: forma)',
        'geo': '地球 (Greek: geo)',
        'hydro': '水 (Greek: hydro)',
        'photo': '光 (Greek: phos)',
        'chron': '時間 (Greek: chronos)',
        'mort': '死亡 (Latin: mors)',
        'vers': '轉向 (Latin: vertere)',
        'flex': '彎曲 (Latin: flectere)',
        'rupt': '破裂 (Latin: rumpere)',
        'aud': '聽 (Latin: audire)',
        'vis': '看 (Latin: videre)',
        'cap': '抓住 (Latin: capere)',
        'tract': '拉 (Latin: trahere)',
        'fact': '做 (Latin: facere)',
        'fect': '完成 (Latin: facere)',
        'firm': '堅固 (Latin: firmus)',
        'gen': '產生 (Latin: generare)',
        'grad': '級別 (Latin: gradus)',
        'man': '手 (Latin: manus)',
        'mit': '發送 (Latin: mittere)',
        'nat': '出生 (Latin: natus)',
        'pass': '受苦 (Latin: pati)',
        'pend': '懸掛 (Latin: pendere)',
        'pos': '放置 (Latin: ponere)',
        'pot': '力量 (Latin: potentia)',
        'sent': '感覺 (Latin: sentire)',
        'solve': '解決 (Latin: solvere)',
        'son': '聲音 (Latin: sonus)',
        'soph': '智慧 (Greek: sophia)',
        'spect': '看 (Latin: spectare)',
        'spir': '呼吸 (Latin: spirare)',
        'strict': '束縛 (Latin: stringere)',
        'stud': '學習 (Latin: studere)',
        'tend': '傾向 (Latin: tendere)',
        'term': '邊界 (Latin: terminus)',
        'terr': '地、土地 (Latin: terra)',
        'test': '見證 (Latin: testis)',
        'text': '編織 (Latin: texere)',
        'tort': '扭轉 (Latin: torquere)',
        'turb': '混亂 (Latin: turbare)',
        'vac': '空 (Latin: vacuus)',
        'vale': '價值 (Latin: valere)',
        'vari': '改變 (Latin: varius)',
        'ven': '來 (Latin: venire)',
        'vent': '事件 (Latin: ventus)',
        'verb': '言語 (Latin: verbum)',
        'vert': '轉向 (Latin: vertere)',
        'via': '路 (Latin: via)',
        'vict': '征服 (Latin: vincere)',
        'vid': '看 (Latin: videre)',
        'vil': '賤 (Latin: vilis)',
        'vir': '人 (Latin: vir)',
        'vis': '力量 (Latin: vis)',
        'viv': '活 (Latin: vivus)',
        'voc': '聲音 (Latin: vocare)',
        'vol': '意願 (Latin: velle)',
        'volt': '翻轉 (Latin: volvere)'
    };

    // 自動生成字根分析的函數
    window.generateEtymology = function() {
        const englishWord = englishInput.value.toLowerCase().trim();
        
        if (!englishWord) {
            alert('請先輸入英文單字');
            return;
        }

        let etymology = '尚未找到相關字根。';
        
        // 在字根詞庫中查找匹配
        for (const root in etymologyDatabase) {
            if (englishWord.includes(root)) {
                etymology = etymologyDatabase[root];
                break;
            }
        }

        etymologyInput.value = etymology;
    };

    // 綁定按鈕點擊事件
    if (generateBtn) {
        generateBtn.addEventListener('click', generateEtymology);
    }

    // 預設單字數據
    const defaultWords = [
        { english: 'apple', chinese: '蘋果', partOfSpeech: '名詞', example: 'I eat an apple every day.', etymology: '來自古英語 "æppel"' },
        { english: 'book', chinese: '書', partOfSpeech: '名詞', example: 'I read a book before bed.', etymology: '來自古英語 "bōc"' },
        { english: 'run', chinese: '跑', partOfSpeech: '動詞', example: 'He likes to run in the park.', etymology: '來自古英語 "rinnan"' },
        { english: 'happy', chinese: '快樂的', partOfSpeech: '形容詞', example: 'She is very happy today.', etymology: '來自古英語 "hæppy"' },
        { english: 'school', chinese: '學校', partOfSpeech: '名詞', example: 'I go to school every morning.', etymology: '來自拉丁語 "schola"' },
        { english: 'friend', chinese: '朋友', partOfSpeech: '名詞', example: 'My best friend is Tom.', etymology: '來自古英語 "frēond"' },
        { english: 'water', chinese: '水', partOfSpeech: '名詞', example: 'I drink water every day.', etymology: '來自古英語 "wæter"' },
        { english: 'play', chinese: '玩', partOfSpeech: '動詞', example: 'Children like to play games.', etymology: '來自古英語 "plegian"' },
        { english: 'big', chinese: '大的', partOfSpeech: '形容詞', example: 'This house is very big.', etymology: '來自古英語 "bīg"' },
        { english: 'time', chinese: '時間', partOfSpeech: '名詞', example: 'What time is it now?', etymology: '來自古英語 "tīma"' }
    ];

    // 重置為預設單字
    window.resetToDefault = function() {
        if (confirm('確定要重置為預設單字嗎？所有自訂單字將被刪除。')) {
            localStorage.setItem('vocabularyWords', JSON.stringify(defaultWords));
            loadWords();
            alert('已恢復為預設單字！');
        }
    };

    // 綁定重置按鈕
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetToDefault);
    }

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
