// === ANIMACIÓN DE NIEVE CAYENDO ===
const snowCanvas = document.getElementById("snow-canvas");
const sCtx = snowCanvas.getContext("2d");
let snowflakes = new Array();

function resizeSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeSnow);
resizeSnow();

for (let i = 0; i < 90; i++) {
    snowflakes.push({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: Math.random() * 3.5 + 1.5,
        speedY: Math.random() * 1.2 + 0.5,
        speedX: Math.random() * 0.6 - 0.3
    });
}

function animateSnow() {
    sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    sCtx.fillStyle = "rgba(255, 255, 255, 0.85)";
    sCtx.beginPath();
    for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];
        sCtx.moveTo(f.x, f.y);
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        f.y += f.speedY;
        f.x += f.speedX;
        if (f.y > snowCanvas.height) {
            f.y = -5;
            f.x = Math.random() * snowCanvas.width;
        }
    }
    sCtx.fill();
    requestAnimationFrame(animateSnow);
}
animateSnow();

// === MISIONES NAVIDEÑAS DE LUAU ===
const levels = new Array(
    {
        tag: "Misión 1 • Variables y Anclaje",
        title: "Sostén el Regalo en el aire",
        desc: "Guarda el objeto en 'local regalo' y activa 'regalo.Anchored = true' para que no caiga en la nieve.",
        hint: "Orden correcto:\n1. local regalo = workspace.RegaloNavidad\n2. regalo.Anchored = true",
        chips: new Array(
            "regalo.Anchored = true",
            "local regalo = workspace.RegaloNavidad",
            "regalo.Anchored = false"
        ),
        solution: new Array(
            "local regalo = workspace.RegaloNavidad",
            "regalo.Anchored = true"
        ),
        explanation: "Con 'local' guardamos el regalo en una variable y con 'Anchored = true' evitamos que la gravedad lo tire.",
        applyVisual: (el, status) => {
            el.style.background = "#d62828";
            el.textContent = "🎁";
            el.style.fontSize = "2.6rem";
            status.textContent = "Anchored: true | Regalo listo";
        }
    },
    {
        tag: "Misión 2 • Luces de Navidad (Neon)",
        title: "Enciende una esfera navideña brillante",
        desc: "Declara la variable 'regalo', cambia su material a Neon y pon su color en verde festivo ('Lime green').",
        hint: "Orden:\n1. local regalo = workspace.RegaloNavidad\n2. regalo.Material = Enum.Material.Neon\n3. regalo.BrickColor = BrickColor.new('Lime green')",
        chips: new Array(
            "regalo.BrickColor = BrickColor.new('Lime green')",
            "local regalo = workspace.RegaloNavidad",
            "regalo.Material = Enum.Material.Neon",
            "regalo.Transparency = 1"
        ),
        solution: new Array(
            "local regalo = workspace.RegaloNavidad",
            "regalo.Material = Enum.Material.Neon",
            "regalo.BrickColor = BrickColor.new('Lime green')"
        ),
        explanation: "Enum.Material.Neon hace que las luces y esferas de tu mapa navideño brillen en la oscuridad.",
        applyVisual: (el, status) => {
            el.style.background = "#2a9d8f";
            el.style.color = "#80ed99";
            el.textContent = "🎄";
            el.style.fontSize = "2.6rem";
            el.classList.add("part-neon");
            status.textContent = "Material: Neon | Color: Lime green";
        }
    },
    {
        tag: "Misión 3 • Bloque de Hielo",
        title: "Crea un cubo de hielo semitransparente",
        desc: "Declara 'regalo', ánclalo y dale una transparencia de 0.5 para que parezca hielo.",
        hint: "Orden:\n1. local regalo = workspace.RegaloNavidad\n2. regalo.Anchored = true\n3. regalo.Transparency = 0.5",
        chips: new Array(
            "regalo.Transparency = 0.5",
            "regalo.Anchored = true",
            "local regalo = workspace.RegaloNavidad",
            "regalo.CanCollide = false"
        ),
        solution: new Array(
            "local regalo = workspace.RegaloNavidad",
            "regalo.Anchored = true",
            "regalo.Transparency = 0.5"
        ),
        explanation: "Con Transparency = 0.5 el bloque deja pasar la luz, ideal para ventanas congeladas o pistas de hielo.",
        applyVisual: (el, status) => {
            el.style.background = "#90e0ef";
            el.style.opacity = "0.55";
            el.textContent = "🧊";
            el.style.fontSize = "2.6rem";
            status.textContent = "Anchored: true | Transparency: 0.5";
        }
    },
    {
        tag: "Misión 4 • Consola Output",
        title: "Envía un saludo de Feliz Navidad",
        desc: "Usa print() para mostrar '¡Feliz Navidad en Roblox!' en la consola Output.",
        hint: "Selecciona:\nprint('¡Feliz Navidad en Roblox!')",
        chips: new Array(
            "console.log('Navidad')",
            "print('¡Feliz Navidad en Roblox!')",
            "echo 'Feliz Navidad'"
        ),
        solution: new Array(
            "print('¡Feliz Navidad en Roblox!')"
        ),
        explanation: "print() nos permite verificar mensajes en el Output mientras probamos nuestro juego navideño.",
        applyVisual: (el, status) => {
            el.style.background = "#fcbf49";
            el.textContent = "🎅";
            el.style.fontSize = "2.6rem";
            status.textContent = "Output: ¡Feliz Navidad en Roblox!";
        }
    },
    {
        tag: "Misión 5 • Ciclos Infinitos",
        title: "Haz girar la estrella del árbol",
        desc: "Arma un ciclo 'while true do' con 'task.wait(0.1)' adentro y ciérralo con 'end'.",
        hint: "Orden:\n1. while true do\n2.     task.wait(0.1)\n3.     regalo.CFrame *= CFrame.Angles(0, 0.1, 0)\n4. end",
        chips: new Array(
            "    regalo.CFrame *= CFrame.Angles(0, 0.1, 0)",
            "end",
            "while true do",
            "    task.wait(0.1)"
        ),
        solution: new Array(
            "while true do",
            "    task.wait(0.1)",
            "    regalo.CFrame *= CFrame.Angles(0, 0.1, 0)",
            "end"
        ),
        explanation: "Siempre incluimos task.wait() dentro de un bucle infinito para que el servidor de Roblox funcione fluido.",
        applyVisual: (el, status) => {
            el.style.background = "#fcbf49";
            el.textContent = "⭐";
            el.style.fontSize = "2.8rem";
            el.classList.add("part-spin");
            status.textContent = "Loop activo: Estrella rotando";
        }
    },
    {
        tag: "Misión 6 • Eventos Touched",
        title: "Entrega un regalo cuando el jugador lo toque",
        desc: "Conecta el evento 'Touched', imprime un aviso de regalo entregado y cierra con 'end)'.",
        hint: "Orden:\n1. regalo.Touched:Connect(function(hit)\n2.     print('¡Recibiste un regalo!')\n3. end)",
        chips: new Array(
            "    print('¡Recibiste un regalo!')",
            "end)",
            "regalo.Touched:Connect(function(hit)",
            "if hit then"
        ),
        solution: new Array(
            "regalo.Touched:Connect(function(hit)",
            "    print('¡Recibiste un regalo!')",
            "end)"
        ),
        explanation: "Con :Connect(function(hit)) puedes programar regalos sorpresa que se abren cuando el jugador los toca.",
        applyVisual: (el, status) => {
            el.style.background = "#d62828";
            el.style.color = "#fcbf49";
            el.textContent = "🎁";
            el.style.fontSize = "2.8rem";
            el.classList.add("part-neon");
            status.textContent = "Evento Touched navideño activo";
        }
    }
);

let currentIdx = 0;
let xp = 0;
let selectedLines = new Array();

const levelDisplay = document.getElementById("level-display");
const xpDisplay = document.getElementById("xp-display");
const missionTag = document.getElementById("mission-tag");
const missionTitle = document.getElementById("mission-title");
const missionDesc = document.getElementById("mission-desc");
const robloxPart = document.getElementById("roblox-part");
const partStatus = document.getElementById("part-status");
const outputConsole = document.getElementById("output-console");
const codeBank = document.getElementById("code-bank");
const scriptArea = document.getElementById("script-area");

const clearBtn = document.getElementById("clear-btn");
const runBtn = document.getElementById("run-btn");
const hintBtn = document.getElementById("hint-btn");
const winModal = document.getElementById("win-modal");
const winExplanation = document.getElementById("win-explanation");
const nextBtn = document.getElementById("next-btn");
function loadMission(idx) {
    currentIdx = idx;
    const m = levels[idx];
    selectedLines = new Array();

    levelDisplay.textContent = idx + 1;
    missionTag.textContent = m.tag;
    missionTitle.textContent = m.title;
    missionDesc.textContent = m.desc;

    robloxPart.className = "roblox-part";
    robloxPart.style = "";
    robloxPart.textContent = "Part";
    partStatus.textContent = "Anchored: false | Transparency: 0";
    logOutput("> Output: Listo para ejecutar tu script navideño...", false);
    winModal.classList.add("hidden");

    codeBank.innerHTML = "";
    m.chips.forEach(lineText => {
        const btn = document.createElement("button");
        btn.className = "code-chip";
        btn.textContent = `+  ${lineText}`;
        btn.addEventListener("click", () => {
            selectedLines.push(lineText);
            renderScriptArea();
        });
        codeBank.appendChild(btn);
    });

    renderScriptArea();
}

function renderScriptArea() {
    scriptArea.innerHTML = "";

    if (selectedLines.length === 0) {
        scriptArea.innerHTML = `<div class="empty-msg">Haz clic en las piezas de arriba para agregarlas aquí...</div>`;
        return;
    }

    selectedLines.forEach((line, index) => {
        const row = document.createElement("div");
        row.className = "script-line";
        row.innerHTML = `<div><span class="line-num">${index + 1}</span>${line}</div><button class="remove-line" title="Quitar línea">✖</button>`;
        row.querySelector(".remove-line").addEventListener("click", () => {
            selectedLines.splice(index, 1);
            renderScriptArea();
        });
        scriptArea.appendChild(row);
    });
}

function logOutput(msg, isError) {
    outputConsole.textContent = msg;
    outputConsole.className = isError ? "output-console output-error" : "output-console";
}

runBtn.addEventListener("click", () => {
    const m = levels[currentIdx];

    if (selectedLines.length === 0) {
        logOutput("> Error: El script está vacío. Agrega líneas de código primero.", true);
        return;
    }

    const isCorrect =
        selectedLines.length === m.solution.length &&
        selectedLines.every((val, i) => val === m.solution[i]);

    if (isCorrect) {
        m.applyVisual(robloxPart, partStatus);
        xp += 100;
        xpDisplay.textContent = xp;
        logOutput("> ✅ ¡Ejecución exitosa! Código Luau navideño válido.", false);

        setTimeout(() => {
            winExplanation.textContent = m.explanation;
            nextBtn.textContent = currentIdx < levels.length - 1 ? "Siguiente Misión ➔" : "🎄 Reiniciar Curso Navideño";
            winModal.classList.remove("hidden");
        }, 900);
    } else {
        if (currentIdx === 0 && !selectedLines.includes("regalo.Anchored = true")) {
            robloxPart.classList.add("part-fall");
            setTimeout(() => robloxPart.classList.remove("part-fall"), 1200);
        }
        logOutput("> ❌ Syntax/Logic Error: Revisa el orden o las líneas seleccionadas.", true);
    }
});

clearBtn.addEventListener("click", () => {
    selectedLines = new Array();
    renderScriptArea();
    logOutput("> Script limpiado.", false);
});

hintBtn.addEventListener("click", () => {
    alert("💡 Pista:\n\n" + levels[currentIdx].hint);
});

nextBtn.addEventListener("click", () => {
    if (currentIdx < levels.length - 1) {
        loadMission(currentIdx + 1);
    } else {
        xp = 0;
        xpDisplay.textContent = 0;
        loadMission(0);
    }
});

loadMission(0);
