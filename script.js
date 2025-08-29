let horarioBase = null;

// Busca hora oficial do Brasil
async function buscarHoraOficial() {
  try {
    const resp = await fetch('http://worldtimeapi.org/api/timezone/America/Sao_Paulo');
    const data = await resp.json();
    horarioBase = new Date(data.datetime);
    document.getElementById("syncStatus").textContent = "✔ Sincronizado";
    document.getElementById("syncStatus").classList.add("sincronizado");
  } catch (e) {
    console.error('Erro ao buscar hora oficial:', e);
    horarioBase = new Date(); // fallback
    document.getElementById("syncStatus").textContent = "⚠ Falha na sincronização";
  }
}

// Atualiza relógio a cada segundo
function atualizarRelogio() {
  if (!horarioBase) return;

  horarioBase = new Date(horarioBase.getTime() + 2000); // incrementa 2 segundo
  const h = String(horarioBase.getHours()).padStart(2, '0');
  const m = String(horarioBase.getMinutes()).padStart(2, '0');
  const s = String(horarioBase.getSeconds()).padStart(2, '0');
  const d = String(horarioBase.getDate()).padStart(2, '0');
  const mn = String(horarioBase.getMonth() + 1).padStart(2, '0');
  const y = horarioBase.getFullYear();

  document.getElementById("clock").textContent = `${h}:${m}:${s}`;
  document.getElementById("date").textContent = `${d}/${mn}/${y}`;
}

// Inicialização
(async () => {
  await buscarHoraOficial();
  if (horarioBase) {
    atualizarRelogio();
    setInterval(atualizarRelogio, 2000);
  }
})();

// Tela de senha
function abrirSenha() {
  document.getElementById("mainButtons").style.display = "none";
  document.getElementById("senhaContainer").style.display = "block";
}

function fecharSenha() {
  document.getElementById("mainButtons").style.display = "flex";
  document.getElementById("senhaContainer").style.display = "none";
  document.getElementById("senhaInput").value = "";
}

function toggleSenha() {
  const input = document.getElementById("senhaInput");
  input.type = input.type === "password" ? "text" : "password";
}

function digitar(num) {
  const input = document.getElementById("senhaInput");
  input.value += num;
}

function apagar() {
  const input = document.getElementById("senhaInput");
  input.value = input.value.slice(0, -1);
}

function confirmarSenha() {
  const senha = document.getElementById("senhaInput").value;
  if (senha.trim() === "") {
    alert("Digite sua senha!");
  } else {
    alert("Senha confirmada: " + senha);
    fecharSenha();
  }
}
