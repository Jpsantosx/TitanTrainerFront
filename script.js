// script.js - Gerador de Treinos com Personal João Pedro Stadler

const form = document.getElementById('treinoForm');
const resultArea = document.getElementById('resultArea');
const resultContent = document.getElementById('resultContent');
const loadingDiv = document.getElementById('loading');

// Endpoint da API (ajuste se necessário, ex: https://seu-backend.onrender.com/generate)
const API_URL = 'https://titan-trainer-nine.vercel.app/generate';   // mesmo host (Flask rodando em localhost:5000)

form.addEventListener('submit', async (e) => {
    e.preventDefault();

   
    const nivel = document.getElementById('nivel').value.trim();
    const objetivo = document.getElementById('objetivo').value.trim();
    const equipamentosRaw = document.getElementById('equipamentos').value.trim();

    if (!nivel || !objetivo) {
        mostrarErro('Preencha o nível e o objetivo do treino.');
        return;
    }

    let equipamentosArray = [];
    if (equipamentosRaw !== "") {
        equipamentosArray = equipamentosRaw.split(',').map(item => item.trim()).filter(item => item !== "");
    }

    const payload = {
        nivel: nivel,
        objetivo: objetivo,
        equipamentos: equipamentosArray
    };

    resultArea.classList.add('hidden');
    loadingDiv.classList.remove('hidden');

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok || data.status === 'error') {
            throw new Error(data.message || 'Erro ao gerar treino');
        }

        
        exibirTreino(data.treino_gerado, data.dados_solicitados);

    } catch (error) {
        mostrarErro(error.message);
    } finally {
        loadingDiv.classList.add('hidden');
    }
});

function exibirTreino(treino, dadosSolicitados) {
    if (!treino || !treino.nome_do_treino) {
        mostrarErro('Resposta da IA não contém um treino válido.');
        return;
    }

    const exerciciosList = treino.exercicios || [];
    const execucaoList = treino.modo_de_execucao || [];

    const html = `
        <div class="treino-nome"> ${escapeHtml(treino.nome_do_treino)}</div>
        <div class="treino-meta">
            <span class="meta-item"><strong>Nível:</strong> ${escapeHtml(treino.nivel)}</span>
            <span class="meta-item"><strong>Duração:</strong> ${escapeHtml(treino.duracao_estimada)}</span>
        </div>

        <div class="subtitle">📋 EXERCÍCIOS (séries x repetições / carga)</div>
        <ul class="exercicios-list">
            ${exerciciosList.map(ex => `<li>🏋️ ${escapeHtml(ex)}</li>`).join('')}
        </ul>

        <div class="subtitle"> MODO DE EXECUÇÃO</div>
        <ul class="execucao-list">
            ${execucaoList.map(passo => `<li>${escapeHtml(passo)}</li>`).join('')}
        </ul>

        <hr />
        <div style="font-size: 0.75rem; color: #71717a; margin-top: 1rem;">
             <strong>Treino gerado com base em:</strong> ${escapeHtml(dadosSolicitados.objetivo)} 
            | Equipamentos: ${dadosSolicitados.equipamentos.length ? dadosSolicitados.equipamentos.join(', ') : 'Peso corporal'}
        </div>
    `;

    resultContent.innerHTML = html;
    resultArea.classList.remove('hidden');
  
    resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function mostrarErro(mensagem) {
    resultContent.innerHTML = `
        <div class="error-message">
             ${escapeHtml(mensagem)}<br>
            <small>Verifique se o servidor Flask está rodando e tente novamente.</small>
        </div>
    `;
    resultArea.classList.remove('hidden');
}

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}