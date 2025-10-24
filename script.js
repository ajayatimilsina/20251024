// Demo dictionary for testing
const DICT = {
  '勉強': {
    kanji: '勉強',
    hiragana: 'べんきょう',
    english: 'study',
    nepali: 'अध्ययन (Adhyayan)',
    jlpt: 'N4',
    example: {
      jp: 'わたしは毎日日本語を勉強します。',
      hira: 'わたしはまいにちにほんごをべんきょうします。',
      nep: 'म हरेक दिन जापानी भाषा पढ्छु। (Ma harek din Japani bhasha padchhu.)'
    }
  },
  // Add more words as needed
};

function renderResult(word) {
  const data = DICT[word];
  if (!data) {
    document.getElementById('resultArea').innerHTML = '<div class="result-card text-center">No result found.</div>';
    return;
  }
  const card = `
    <div class="result-card fade-in">
      <div class="mb-2">
        <span class="sword-kanji">⚔️ ${data.kanji}</span>
        <button class="speech-btn" onclick="speakJapanese('${data.kanji}')">🔊</button>
      </div>
      <div><strong>ひらがな:</strong> ${data.hiragana}</div>
      <div><strong>English:</strong> ${data.english}</div>
      <div><strong>Nepali:</strong> ${data.nepali}</div>
      <div><strong>JLPT Level:</strong> ${data.jlpt}</div>
      <div class="mt-3">
        <div class="jp-example"><strong>📘 例文:</strong> ${data.example.jp}</div>
        <div class="hira-example">${data.example.hira}</div>
        <div class="nep-example">${data.example.nep}</div>
      </div>
    </div>
  `;
  document.getElementById('resultArea').innerHTML = card;
}

function speakJapanese(text) {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    window.speechSynthesis.speak(utter);
  }
}

document.getElementById('jpInput').addEventListener('input', function() {
  const word = this.value.trim();
  if (word) renderResult(word);
  else document.getElementById('resultArea').innerHTML = '';
});

document.getElementById('jlptFilter').addEventListener('change', function() {
  const filter = this.value;
  const word = document.getElementById('jpInput').value.trim();
  if (!word) return;
  const data = DICT[word];
  if (!data) return renderResult(word);
  if (filter === 'all' || data.jlpt === filter) renderResult(word);
  else document.getElementById('resultArea').innerHTML = '<div class="result-card text-center">No result for selected JLPT level.</div>';
});
