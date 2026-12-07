const examples = {
    // --- HTML FELADATOK ---
    'h1': '<h1>Ez egy főcím</h1>\n<p>Ez pedig egy bekezdés alatta.</p>',
    'h2': '<h3>Kép beillesztése:</h3>\n<img src="https://picsum.photos/200" alt="Minta kép" style="border-radius: 10px;">\n<p>A fenti képet HTML-lel illesztettük be.</p>',
    'h3': '<h3>Bevásárlólista:</h3>\n<ul>\n  <li>Tej</li>\n  <li>Kenyér</li>\n  <li>Alma</li>\n</ul>',
    'h4': '<table border="1" style="width:100%; border-collapse: collapse; color: black;">\n  <tr style="background: #eee;">\n    <th>Név</th>\n    <th>Pont</th>\n  </tr>\n  <tr>\n    <td>Peti</td>\n    <td>50</td>\n  </tr>\n</table>',
    'h5': '<a href="https://www.google.com" target="_blank">Kattints ide a Google megnyitásához!</a>\n<br>\n<p>A link kék és aláhúzott alapértelmezetten.</p>',
    'h6': '\n<h1>Nézz bele a kódba!</h1>\n<p>A bal oldali szerkesztőben látsz egy szürke sort, ami az oldalon nem jelenik meg.</p>\n<p>Próbáld meg átírni a komment tartalmát!</p>',
    'h7': '<iframe src="https://www.wikipedia.org" style="width: 100%; height: 1000px; border: 2px solid #2ecc71; border-radius: 10px;"></iframe>',
    'h8': '<style>\n  .container {\n    padding: 20px;\n    background-color: #1e293b;\n    border-radius: 15px;\n    color: white;\n    font-family: sans-serif;\n  }\n  input, select {\n    width: 100%;\n    padding: 10px;\n    margin: 8px 0 15px 0;\n    border-radius: 5px;\n    border: 1px solid #334155;\n    background: #0f172a;\n    color: white;\n    box-sizing: border-box;\n  }\n  label {\n    font-size: 14px;\n    color: #10b981;\n    font-weight: bold;\n  }\n</style>\n\n<div class="container">\n  <h3>Kapcsolat</h3>\n  <label>Név:</label>\n  <input type="text" placeholder="Írd be a neved...">\n  <label>Tárgy:</label>\n  <select>\n    <option>Érdeklődés</option>\n    <option>Hiba jelentése</option>\n    <option>Egyéb</option>\n  </select>\n  <label>Születési dátum:</label>\n  <input type="date">\n</div>',
    'h9': '<style>\n  .container {\n    padding: 20px;\n    background-color: #0f172a;\n    border-radius: 15px;\n    text-align: center;\n    font-family: sans-serif;\n    color: white;\n  }\n  video {\n    width: 100%;\n    max-width: 400px;\n    border-radius: 10px;\n    border: 2px solid #10b981;\n  }\n</style>\n\n<div class="container">\n  <h3>Videó beágyazása</h3>\n  <p>HTML5 natív lejátszó használata:</p>\n  <video controls>\n    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">\n    A böngésződ nem támogatja a videót.\n  </video>\n</div>',

    // --- CSS FELADATOK ---
    'c1': '<style>\n  body { background-color: #1a1a1a; color: #ffffff; font-family: sans-serif; padding: 20px; }\n  .box { border: 2px solid #04AA6D; padding: 15px; border-radius: 8px; }\n</style>\n<div class="box">\n  <h2>Sötét mód aktív</h2>\n  <p>Ez egy sötét stílusú doboz.</p>\n</div>',
    'c2': '<style>\n  .card {\n    width: 200px; padding: 20px; text-align: center;\n    background: white; color: black;\n    border-radius: 15px;\n    box-shadow: 0 10px 20px rgba(0,0,0,0.2);\n  }\n</style>\n<div class="card">Árnyékolt kártya</div>',
    'c3': '<style>\n  .btn {\n    background: linear-gradient(to right, #04AA6D, #008CBA);\n    color: white; padding: 15px 32px; border: none;\n    border-radius: 5px; cursor: pointer; transition: 0.3s;\n  }\n  .btn:hover { opacity: 0.8; transform: scale(1.05); }\n</style>\n<button class="btn">Gradiens Gomb</button>',
    'c4': '<style>\n  @keyframes pulse {\n    0% { transform: scale(1); }\n    50% { transform: scale(1.2); }\n    100% { transform: scale(1); }\n  }\n  .heart { font-size: 60px; animation: pulse 1s infinite; text-align: center; }\n</style>\n<div class="heart">❤️</div>',
    'c5': '<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 300px;\n    background-color: #0f172a;\n    border-radius: 15px;\n  }\n  .circle-img {\n    width: 150px;\n    height: 150px;\n    border-radius: 50%;\n    object-fit: cover;\n    border: 5px solid #10b981;\n    box-shadow: 0 0 20px rgba(16, 185, 129, 0.5);\n  }\n</style>\n\n<div class="container">\n  <img src="https://picsum.photos/300/300" class="circle-img" alt="Profilkép minta">\n</div>',
    'c6': '<style>\n  .rotate-box {\n    width: 100px; height: 100px;\n    background: red; color: white;\n    display: flex; align-items: center; justify-content: center;\n    transition: 0.5s; cursor: pointer;\n  }\n  .rotate-box:hover { transform: rotate(45deg); background: orange; }\n</style>\n<div class="rotate-box">Húzd rám!</div>',
    'c7': '<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 300px;\n    background-color: #1a1a1a;\n    border: 2px dashed #444;\n    border-radius: 15px;\n  }\n  .box {\n    width: 80px;\n    height: 80px;\n    background: linear-gradient(45deg, #2ecc71, #27ae60);\n    border-radius: 10px;\n    box-shadow: 0 0 20px rgba(46, 204, 113, 0.5);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    color: white;\n    font-weight: bold;\n  }\n</style>\n\n<div class="container">\n  <div class="box">Flex</div>\n</div>',
    'c8': '<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#0f172a;margin:0;"><div class="n-c"><h2>Neon Keret</h2><p>Animált szegély</p></div></div><style>.n-c{position:relative;width:200px;height:120px;background:#1e293b;color:white;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:10px;font-family:sans-serif;border:2px solid #10b981;animation:p 2s infinite alternate;}@keyframes p{from{box-shadow:0 0 5px #10b981;}to{box-shadow:0 0 25px #10b981;}}</style>',
    'c9': '<style>\n  .container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 300px;\n    background: linear-gradient(135deg, #0f172a 0%, #334155 100%);\n    border-radius: 15px;\n  }\n  .glass-card {\n    width: 200px;\n    height: 120px;\n    background: rgba(255, 255, 255, 0.1);\n    backdrop-filter: blur(10px);\n    -webkit-backdrop-filter: blur(10px);\n    border: 1px solid rgba(255, 255, 255, 0.2);\n    border-radius: 15px;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    color: white;\n    font-family: sans-serif;\n    font-weight: bold;\n    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);\n  }\n</style>\n\n<div class="container">\n  <div class="glass-card">Üveg effekt</div>\n</div>',

    // --- JS FELADATOK ---
    'j1': '// Interaktív üzenetek\nlet nev = prompt("Hogy hívnak?");\nif(nev) {\n  alert("Szia " + nev + "! Üdv a tanfolyamon!");\n}',
    'j2': '// Életkor ellenőrzése\nlet kor = prompt("Hány éves vagy?");\nif(kor) {\n  if(kor >= 18) {\n    alert("Te már felnőtt vagy!");\n  } else {\n    alert("Még kiskorú vagy.");\n  }\n}',
    'j3': 'function frissit() {\n  document.body.innerHTML = "<h1>" + new Date().toLocaleTimeString() + "</h1>";\n}\nsetInterval(frissit, 1000);\nfrissit();',
    'j4': 'window.onload=function(){document.body.innerHTML="<button id=\\"gomb\\">Színváltás</button>";document.getElementById("gomb").onclick=function(){document.body.style.backgroundColor="#"+Math.floor(Math.random()*16777215).toString(16);};};',
    'j5': 'let a = prompt("Első szám:");\nlet b = prompt("Második szám:");\nlet osszeg = Number(a) + Number(b);\nalert("Az eredmény: " + osszeg);',
    'j6': 'let ora = new Date().getHours();\nif (ora < 12) {\n  alert("Jó reggelt!");\n} else {\n  alert("Jó napot / estét!");\n}',
    'j7': '// Betűszámláló (szóközök nélkül)\nlet mondat = prompt("Írj be egy mondatot:");\nif (mondat) {\n    let tisztaSzoveg = mondat.replace(/\\s+/g, "");\n    let darab = tisztaSzoveg.length;\n    alert("A mondat " + darab + " betűt tartalmaz (szóközök nélkül).");\n}',
    'j8': '// Átlagszámító program\nlet bevitel = prompt("Adj meg számokat vesszővel elválasztva (pl: 4,5,3,5):");\nif (bevitel) {\n    let szamok = bevitel.split(",").map(Number);\n    let osszeg = 0;\n    for (let i = 0; i < szamok.length; i++) {\n        osszeg += szamok[i];\n    }\n    let atlag = osszeg / szamok.length;\n    alert("A számok átlaga: " + atlag.toFixed(2));\n}',
    'j9': '\n<div class="dice-box">\n  <div id="dice" class="dice">\n    <div class="face f1">1</div>\n    <div class="face f2">6</div>\n    <div class="face f3">3</div>\n    <div class="face f4">4</div>\n    <div class="face f5">2</div>\n    <div class="face f6">5</div>\n  </div>\n</div>\n\n<button onclick="roll()">Dobás!</button>\n\n<style>\n  body { display: flex; flex-direction: column; align-items: center; background: #1e272e; color: white; font-family: sans-serif; }\n  .dice-box { perspective: 400px; margin: 50px; }\n  .dice { width: 60px; height: 60px; position: relative; transform-style: preserve-3d; transition: transform 1s; }\n  .face { position: absolute; width: 60px; height: 60px; background: #1e272e; border: 2px solid #2ecc71; color: #2ecc71; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; border-radius: 8px; }\n  .f1 { transform: translateZ(30px); }\n  .f2 { transform: rotateY(180deg) translateZ(30px); }\n  .f3 { transform: rotateY(90deg) translateZ(30px); }\n  .f4 { transform: rotateY(-90deg) translateZ(30px); }\n  .f5 { transform: rotateX(90deg) translateZ(30px); }\n  .f6 { transform: rotateX(-90deg) translateZ(30px); }\n  button { background: #2ecc71; border: none; padding: 10px 20px; color: white; border-radius: 5px; cursor: pointer; }\n</style>\n\n<script>\n  function roll() {\n    const dice = document.getElementById("dice");\n    const x = Math.floor(Math.random() * 4) * 90 + 720;\n    const y = Math.floor(Math.random() * 4) * 90 + 720;\n    dice.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;\n  }\n</script>',

    // --- PYTHON FELADATOK ---
    'p1': 'a = 15\nb = 4\nprint(f"Összeg: {a + b}")\nprint(f"Szorzat: {a * b}")',
    'p2': 'import random\nszam = random.randint(1, 100)\nprint(f"A szerencseszámod ma: {szam}")',
    'p3': 'gyumolcsok = ["Alma", "Banán", "Eper", "Kivi"]\nprint("A listám tartalma:")\nfor g in gyumolcsok:\n    print(f"- {g}")',
    'p4': 'def udvozol(nev):\n    print(f"Szia {nev}! Ez egy Python függvény kimenete.")\n\nudvozol("Tanuló")',
    'p5': 'szam = 7\nif szam % 2 == 0:\n    print(f"A {szam} paros szam.")\nelse:\n    print(f"A {szam} paratlan szam.")',
    'p6': 'import time\nprint("Kiloves indul:")\nfor i in range(5, 0, -1):\n    print(i)\nprint("BUMM! 🚀")',
    'p7': 'import random\nszam = random.randint(1, 10)\ntipp = int(input("Gondoltam egy számra 1 és 10 között. Tippelj: "))\nif tipp == szam:\n    print("Talált!")\nelse:\n    print("Nem talált. A szám:", szam)',
    'p8': '# Szöveg megfordító\nszoveg = "Kódoló Akadémia"\nmegforditva = szoveg[::-1]\n\nprint(f"Eredeti szöveg: {szoveg}")\nprint(f"Megfordítva: {megforditva}")\n\nif szoveg.lower() == megforditva.lower():\n    print("Ez egy palindrom! (Oda-vissza ugyanaz)")',
    'p9': '# Rajzoljunk egy háromszöget csillagokból!\nmagassag = 5\n\nprint(f"Háromszög kirajzolása ({magassag} sor):")\nfor i in range(1, magassag + 1):\n    print("*" * i)\n\nprint("\\nKész is!")'
};

// --- KATEGÓRIAVÁLTÁS ---
function showCat(catId, btnElement) {
    document.querySelectorAll('.category-content').forEach((c) => c.classList.remove('active'));
    const target = document.getElementById(catId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.menu-btn').forEach((b) => b.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    } else if (typeof event !== 'undefined' && event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

// --- KÓDSZERKESZTŐ FUTTATÁS ÉS MENTÉS ---
function runCode() {
    const editorEl = document.getElementById('editor');
    const previewFrame = document.getElementById('preview');
    if (!editorEl || !previewFrame || !previewFrame.contentWindow) return;

    const code = editorEl.value;
    const preview = previewFrame.contentWindow.document;
    const urlParams = new URLSearchParams(window.location.search);
    const lang = (urlParams.get('lang') || '').toLowerCase();

    preview.open();

    if (lang === 'html') {
        preview.write(code);
    } else if (lang === 'css') {
        preview.write(`<!DOCTYPE html><html><head><style>${code}</style></head><body><div class="box">CSS minta előnézet</div><button class="btn">Gomb minta</button></body></html>`);
    } else if (lang === 'js') {
        preview.write(`<!DOCTYPE html><html><body><script>${code}<\/script><p style="color:gray;font-family:sans-serif;">(A JS kód lefutott.)</p></body></html>`);
    } else if (lang === 'python') {
        const indentedCode = code.split('\n').map((line) => '    ' + line).join('\n');
        preview.write(`<!DOCTYPE html><html><head>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/brython/3.10.5/brython.min.js"><\/script>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/brython/3.10.5/brython_stdlib.min.js"><\/script>
        </head><body onload="brython()">
            <script type="text/python">
from browser import document
import sys

class MyOutput:
    def write(self, text):
        document['console'].innerHTML += text

sys.stdout = MyOutput()

try:
${indentedCode}
except Exception as e:
    print(e)
            <\/script>
            <div id="console" style="font-family:monospace;background:#000;color:#0f0;padding:15px;border-radius:5px;min-height:100px;white-space:pre-wrap;"></div>
        </body></html>`);
    } else {
        preview.write(code);
    }

    preview.close();
}

function mentesTxt() {
    const textarea = document.getElementById('editor');
    if (!textarea) {
        console.error('Nem találom a szerkesztő területet!');
        return;
    }

    const blob = new Blob([textarea.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'akademia kod.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// --- VILÁGÓRA ÉS DÁTUM ---
function clockEngine() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const clockElement = document.getElementById('digital-clock');
    if (clockElement) {
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        dateElement.textContent = now.toLocaleDateString('hu-HU', options);
    }
}

// --- TANULÁSI STOPPER ---
let stopperInterval = null;
let stopperSeconds = 0;
let isStopperRunning = false;

function formatTime(totalSec) {
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function toggleStopper() {
    const btn = document.getElementById('stopper-btn');
    const display = document.getElementById('stopper-display');
    if (!btn || !display) return;

    if (!isStopperRunning) {
        isStopperRunning = true;
        btn.innerText = 'Megállítás';
        btn.style.backgroundColor = '#e74c3c';
        stopperInterval = setInterval(() => {
            stopperSeconds++;
            display.innerText = formatTime(stopperSeconds);
        }, 1000);
    } else {
        isStopperRunning = false;
        btn.innerText = 'Folytatás';
        btn.style.backgroundColor = '#2ecc71';
        clearInterval(stopperInterval);
    }
}

function resetStopper() {
    isStopperRunning = false;
    clearInterval(stopperInterval);
    stopperSeconds = 0;
    const display = document.getElementById('stopper-display');
    const btn = document.getElementById('stopper-btn');
    if (display) display.innerText = '00:00:00';
    if (btn) {
        btn.innerText = 'Indítás';
        btn.style.backgroundColor = '#34495e';
    }
}

// --- LENYÍLÓ MENÜ ---
function toggleMenu() {
    const dropdown = document.getElementById('myDropdown');
    if (dropdown) dropdown.classList.toggle('show');
}

window.addEventListener('click', (event) => {
    if (!event.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-content.show').forEach((openDropdown) => {
            openDropdown.classList.remove('show');
        });
    }
});

// --- 3D KOCKADOBÁS ÚJ ABLAKBAN ---
function spinDiceElement(diceEl) {
    if (!diceEl) return;
    const xRand = Math.floor(Math.random() * 4) * 90 + 1080;
    const yRand = Math.floor(Math.random() * 4) * 90 + 1080;

    diceEl.style.transition = 'none';
    diceEl.style.transform = 'rotateX(0deg) rotateY(0deg)';

    setTimeout(() => {
        diceEl.style.transition = 'transform 1.5s cubic-bezier(0.17, 0.67, 0.83, 0.67)';
        diceEl.style.transform = `rotateX(${xRand}deg) rotateY(${yRand}deg)`;
    }, 50);
}

function openDicePage() {
    const newWin = window.open('', '_blank');
    if (!newWin) return;

    const doc = newWin.document;
    doc.open();
    doc.write('<!DOCTYPE html><html lang="hu"><head><meta charset="UTF-8"><title>3D Kockadobás</title></head><body></body></html>');
    doc.close();

    const styleLink = doc.createElement('link');
    styleLink.rel = 'stylesheet';
    styleLink.href = new URL('style.css', window.location.href).href;
    doc.head.appendChild(styleLink);

    doc.body.className = 'dice-page-body';

    const card = doc.createElement('div');
    card.className = 'main-card';

    const title = doc.createElement('h1');
    title.textContent = '3D Kockadobás';

    const container = doc.createElement('div');
    container.className = 'dice-container';

    const dice = doc.createElement('div');
    dice.className = 'dice';

    const faces = [
        { cls: 'f1', val: '1' },
        { cls: 'f2', val: '6' },
        { cls: 'f3', val: '3' },
        { cls: 'f4', val: '4' },
        { cls: 'f5', val: '2' },
        { cls: 'f6', val: '5' }
    ];

    faces.forEach(({ cls, val }) => {
        const face = doc.createElement('div');
        face.className = `face ${cls}`;
        face.textContent = val;
        dice.appendChild(face);
    });

    const rollBtn = doc.createElement('button');
    rollBtn.type = 'button';
    rollBtn.className = 'roll-btn';
    rollBtn.textContent = 'Új dobás!';
    rollBtn.addEventListener('click', () => spinDiceElement(dice));

    container.appendChild(dice);
    card.append(title, container, rollBtn);
    doc.body.appendChild(card);

    newWin.addEventListener('load', () => spinDiceElement(dice));
    spinDiceElement(dice);
}

// --- EGYSÉGES INDÍTÁS ---
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('digital-clock') || document.getElementById('current-date')) {
        clockEngine();
        setInterval(clockEngine, 1000);
    }

    const urlParams = new URLSearchParams(window.location.search);
    const lang = urlParams.get('lang');
    const ex = urlParams.get('ex');
    const editor = document.getElementById('editor');
    const langDisplay = document.getElementById('current-lang');

    if (lang && ex && editor) {
        if (langDisplay) langDisplay.innerText = 'Nyelv: ' + lang.toUpperCase();
        editor.value = examples[ex] || '// Írd ide a kódot...';
        setTimeout(runCode, 300);
    }
});