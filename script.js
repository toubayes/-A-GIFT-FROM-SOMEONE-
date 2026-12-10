const ui = document.getElementById("ui");
const totalItems = 100;

for (let i = 1; i <= totalItems; i++) {
  const love = document.createElement("div");
  love.className = "love";
  love.style.setProperty("--i", i);

  love.innerHTML = `
    <div class="love_horizontal">
      <div class="love_vertical">
        <div class="love_word">Youcef </div>
      </div>
    </div>
  `;

  ui.appendChild(love);
}


document.addEventListener('mousemove', function(e) {
  createSparkle(e.clientX, e.clientY);
});

document.addEventListener('touchmove', function(e) {
  const touch = e.touches[0];
  createSparkle(touch.clientX, touch.clientY);
});

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.style.position = 'fixed';
  sparkle.style.left = x + 'px';
  sparkle.style.top = y + 'px';
  sparkle.style.width = '6px';
  sparkle.style.height = '6px';
  sparkle.style.borderRadius = '50%';
  sparkle.style.backgroundColor = '#ffd700';
  sparkle.style.boxShadow = '0 0 10px #ffd700, 0 0 20px #00ffcc';
  sparkle.style.pointerEvents = 'none';
  sparkle.style.zIndex = '999';
  sparkle.style.transition = 'all 0.8s ease-out';
  
  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.style.transform = `translate(${(Math.random() - 0.5) * 40}px, ${(Math.random() - 0.5) * 40}px) scale(0)`;
    sparkle.style.opacity = '0';
  }, 10);

  setTimeout(() => {
    sparkle.remove();
  }, 800);
}

const lines = [
  "> Initializing special_gift.exe...",
  "> Target Developer: Youcef [Verified ✓]",
  "> Loading respect, pride & friendship... 100%",
  "> Compiling masterpiece... Done! ✨"
];

const terminalText = document.getElementById("terminal-text");
const terminalIntro = document.getElementById("terminal-intro");
let lineIndex = 0;

function showNextLine() {
  if (lineIndex < lines.length) {
    const p = document.createElement("div");
    p.textContent = lines[lineIndex];
    terminalText.appendChild(p);
    lineIndex++;
    setTimeout(showNextLine, 900); 
  } else {
    setTimeout(() => {
      terminalIntro.style.opacity = "0";
      setTimeout(() => {
        terminalIntro.style.display = "none";
      }, 1000);
    }, 800);
  }
}

window.addEventListener("load", showNextLine);


document.addEventListener("click", function(e) {
  const symbols = ["</>", "{ }", "★", "01", "♥"];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement("div");
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.position = "fixed";
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
    el.style.color = "#ffd700";
    el.style.fontFamily = "monospace";
    el.style.fontSize = "14px";
    el.style.fontWeight = "bold";
    el.style.textShadow = "0 0 8px #ffd700";
    el.style.pointerEvents = "none";
    el.style.zIndex = "1000";
    el.style.transition = "all 0.9s ease-out";
    document.body.appendChild(el);

    setTimeout(() => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 50 + Math.random() * 60;
      el.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0.5)`;
      el.style.opacity = "0";
    }, 10);

    setTimeout(() => el.remove(), 900);
  }
});


const surpriseMessages = [
  "القادم اجمل باذن الله اؤمن بك و بذكائك و ابداعك ابواب الخير ستفتح لك قريب✨",
  "أنت مبرمج مبدع وإنسان استثنائي 💻",
  " بالعزيمة و الارادة تتذلل الصعاب🌟",
  "استمر يا بطل، القادم أجمل بكثير 💛"
];
let msgIndex = 0;

document.addEventListener("click", function(e) {
  
  const ui = document.getElementById("ui");
  if (ui) {
    ui.style.transition = "transform 0.3s ease, filter 0.3s ease";
    ui.style.transform = "scale(1.15)";
    ui.style.filter = "drop-shadow(0 0 25px #ffd700)";
    setTimeout(() => {
      ui.style.transform = "scale(1)";
      ui.style.filter = "none";
    }, 300);
  }

  
  const icons = ["✨", "💛", "⭐", "💻"];
  for (let i = 0; i < 10; i++) {
    const star = document.createElement("div");
    star.textContent = icons[Math.floor(Math.random() * icons.length)];
    star.style.position = "fixed";
    star.style.left = e.clientX + "px";
    star.style.top = e.clientY + "px";
    star.style.fontSize = (14 + Math.random() * 12) + "px";
    star.style.pointerEvents = "none";
    star.style.zIndex = "9999";
    star.style.transition = "all 1s ease-out";
    document.body.appendChild(star);

    setTimeout(() => {
      const moveX = (Math.random() - 0.5) * 160;
      const moveY = -60 - Math.random() * 100;
      star.style.transform = `translate(${moveX}px, ${moveY}px) scale(0.4)`;
      star.style.opacity = "0";
    }, 10);

    setTimeout(() => star.remove(), 1000);
  }

  
  const popup = document.createElement("div");
  popup.textContent = surpriseMessages[msgIndex];
  msgIndex = (msgIndex + 1) % surpriseMessages.length;
  
  popup.style.position = "fixed";
  popup.style.left = "50%";
  popup.style.bottom = "30px";
  popup.style.transform = "translateX(-50%)";
  popup.style.background = "rgba(0, 0, 0, 0.85)";
  popup.style.color = "#ffd700";
  popup.style.border = "1px solid #ffd700";
  popup.style.padding = "10px 22px";
  popup.style.borderRadius = "25px";
  popup.style.fontSize = "16px";
  popup.style.fontWeight = "bold";
  popup.style.boxShadow = "0 0 15px rgba(255, 215, 0, 0.4)";
  popup.style.zIndex = "9999";
  popup.style.transition = "opacity 0.5s ease";
  document.body.appendChild(popup);

  setTimeout(() => { popup.style.opacity = "0"; }, 2200);
  setTimeout(() => { popup.remove(); }, 2700);
});

const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.4; 

document.addEventListener("click", function() {
  if (bgMusic.paused) {
    bgMusic.play();
  }
}, { once: true });
