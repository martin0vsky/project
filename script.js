
// Treści dla każdego modułu (+ tłumaczenie)
const translations = {
  pl: {
    mainTitle: "Centrum Business Management",
    desc: "Wybierz moduł, który Cię interesuje:",
    termsBtn: "Nauka pojęć",
    plannerBtn: "Planer projektów",
    simBtn: "Symulator decyzji",
    calcBtn: "Kalkulator finansowy",
    swotBtn: "Analiza SWOT",
    modules: {
      terms: `<h2>Pojęcia biznesowe</h2><ul><li>ROI – Zwrot z inwestycji</li><li>Cash flow – przepływy pieniężne</li><li>Leadership – przywództwo</li><li>SWOT – analiza mocnych/słabych stron</li><li>Benchmarking – analiza porównawcza</li></ul>`,
      planner: `<h2>Planer projektów/studiów</h2><p>Dodaj zadania i śledź postęp.</p><input type='text' id='taskInput' placeholder='Nowe zadanie'><button onclick='addTask()'>Dodaj</button><ul id='taskList'></ul>`,
      simulator: `<h2>Symulator decyzji biznesowych</h2><p>Wybierz decyzję i zobacz jej skutek (demo).</p><button onclick='alert('Zysk wzrasta!')'>Inwestuj w reklamę</button> <button onclick='alert('Oszczędności rosną...')'>Cięcie kosztów</button>`,
      calculator: `<h2>Kalkulator finansowy</h2><p>Oblicz ROI: <input id='roiA' type='number' placeholder='Zysk'><input id='roiB' type='number' placeholder='Koszt'><button onclick='calcROI()'>Oblicz</button><span id='roiResult'></span></p>`,
      swot: `<h2>Generator SWOT</h2><p>Wpisz informacje, by wygenerować analizę SWOT.</p><textarea id='swotInput' placeholder='Opis projektu/firmy'></textarea><br><button onclick='genSWOT()'>Generuj SWOT</button><pre id='swotResult'></pre>`
    }
  },
  en: {
    mainTitle: "Business Management Center",
    desc: "Choose the module you are interested in:",
    termsBtn: "Business Terms",
    plannerBtn: "Project Planner",
    simBtn: "Decision Simulator",
    calcBtn: "Financial Calculator",
    swotBtn: "SWOT Analysis",
    modules: {
      terms: `<h2>Business Terms</h2><ul><li>ROI – Return on Investment</li><li>Cash flow – money flow</li><li>Leadership</li><li>SWOT – strengths/weaknesses</li><li>Benchmarking</li></ul>`,
      planner: `<h2>Project/Study Planner</h2><p>Add tasks and track progress.</p><input type='text' id='taskInput' placeholder='New task'><button onclick='addTask()'>Add</button><ul id='taskList'></ul>`,
      simulator: `<h2>Business Decision Simulator</h2><p>Choose a decision and see the effect (demo).</p><button onclick='alert('Profit increases!')'>Invest in marketing</button> <button onclick='alert('Savings grow...')'>Reduce costs</button>`,
      calculator: `<h2>Financial Calculator</h2><p>Calculate ROI: <input id='roiA' type='number' placeholder='Profit'><input id='roiB' type='number' placeholder='Cost'><button onclick='calcROI()'>Calculate</button><span id='roiResult'></span></p>`,
      swot: `<h2>SWOT Generator</h2><p>Type information and generate a SWOT analysis.</p><textarea id='swotInput' placeholder='Project/company description'></textarea><br><button onclick='genSWOT()'>Generate SWOT</button><pre id='swotResult'></pre>`
    }
  }
};

let currentLang = 'pl';
function switchLang(lang) {
  currentLang = lang;
  document.getElementById('mainTitle').textContent = translations[lang].mainTitle;
  document.getElementById('desc').textContent = translations[lang].desc;
  document.getElementById('termsBtn').textContent = translations[lang].termsBtn;
  document.getElementById('plannerBtn').textContent = translations[lang].plannerBtn;
  document.getElementById('simBtn').textContent = translations[lang].simBtn;
  document.getElementById('calcBtn').textContent = translations[lang].calcBtn;
  document.getElementById('swotBtn').textContent = translations[lang].swotBtn;
  document.getElementById('content').innerHTML = '';
}

document.getElementById('plBtn').onclick = () => switchLang('pl');
document.getElementById('enBtn').onclick = () => switchLang('en');

function showModule(module) {
  document.getElementById('content').innerHTML = translations[currentLang].modules[module];
}

window.addEventListener('DOMContentLoaded', () => { switchLang('pl'); });

// Planer Zadań
window.addTask = function() {
  const input = document.getElementById('taskInput');
  const ul = document.getElementById('taskList');
  if(input && input.value.trim()) {
    const li = document.createElement('li');
    li.textContent = input.value;
    ul.appendChild(li);
    input.value = '';
  }
}
// Kalkulator ROI
window.calcROI = function() {
  let a = document.getElementById('roiA').value;
  let b = document.getElementById('roiB').value;
  let res = document.getElementById('roiResult');
  if(a && b) res.textContent = ' ROI: ' + (100 * (+a/(+b))).toFixed(1) + '%';
  else res.textContent = '';
}
// Generator SWOT (demo)
window.genSWOT = function() {
  const txt = document.getElementById('swotInput').value;
  let res = "
Mocne strony / Strengths: ... 
Słabości / Weaknesses: ... 
Szanse / Opportunities: ... 
Zagrożenia / Threats: ... 

";
  document.getElementById('swotResult').textContent = res;
}
