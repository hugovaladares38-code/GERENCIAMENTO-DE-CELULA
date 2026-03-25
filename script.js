const fields = [
    'nome-igreja', 'nome-grupo', 'lider', 'vice-lider', 'secretario',
    'anfitriao', 'endereco', 'membros', 'tema', 'versiculo', 'oferta', 'taxa'
];

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    
    // Ouvinte para salvar automaticamente e calcular total
    fields.forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            salvarDados();
            if(id === 'oferta' || id === 'taxa') calcularTotal();
        });
    });

    // Upload de Logo
    document.getElementById('logo-upload').addEventListener('change', function(e) {
        const reader = new FileReader();
        reader.onload = function() {
            const base64 = reader.result;
            document.getElementById('logo-preview').src = base64;
            localStorage.setItem('celula-logo', base64);
        }
        reader.readAsDataURL(e.target.files[0]);
    });
});

function calcularTotal() {
    const oferta = parseFloat(document.getElementById('oferta').value) || 0;
    const taxaPercentual = parseFloat(document.getElementById('taxa').value) || 0;

    // Cálculo: Oferta menos o valor da porcentagem
    // Exemplo: 100 - (100 * 20 / 100) = 80
    const valorDesconto = (oferta * taxaPercentual) / 100;
    const total = oferta - valorDesconto;

    document.getElementById('total-arrecadado').innerText = `R$ ${total.toLocaleString('pt-br', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
}
function salvarDados() {
    const dados = {};
    fields.forEach(id => {
        dados[id] = document.getElementById(id).value;
    });
    localStorage.setItem('celula-dados', JSON.stringify(dados));
}

function carregarDados() {
    const dadosSalvos = JSON.parse(localStorage.getItem('celula-dados'));
    const logoSalva = localStorage.getItem('celula-logo');

    if (dadosSalvos) {
        fields.forEach(id => {
            if(dadosSalvos[id]) document.getElementById(id).value = dadosSalvos[id];
        });
        calcularTotal();
    }
    if (logoSalva) document.getElementById('logo-preview').src = logoSalva;
}

function limparDados() {
    if(confirm("Deseja realmente limpar todos os campos?")) {
        localStorage.clear();
        location.reload();
    }
}

async function gerarPDF() {
    const nomeGrupo = document.getElementById('nome-grupo').value || 'Relatório de Célula';
    const nomeIgreja = document.getElementById('nome-igreja').value || 'Igreja';
    const logoSrc = document.getElementById('logo-preview').src;

    // Captura os valores dos campos
    const dados = {
        lider: document.getElementById('lider').value,
        vice: document.getElementById('vice-lider').value,
        secretario: document.getElementById('secretario').value,
        anfitriao: document.getElementById('anfitriao').value,
        endereco: document.getElementById('endereco').value,
        membros: document.getElementById('membros').value,
        tema: document.getElementById('tema').value,
        versiculo: document.getElementById('versiculo').value,
        oferta: document.getElementById('oferta').value,
        taxa: document.getElementById('taxa').value,
        total: document.getElementById('total-arrecadado').innerText
    };

    // Cria um elemento oculto apenas para o PDF
    const areaImpressao = document.createElement('div');
    areaImpressao.style.padding = "40px";
    areaImpressao.style.color = "#333";
    areaImpressao.style.fontFamily = "Arial, sans-serif";

    areaImpressao.innerHTML = `
        <div style="text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 20px; margin-bottom: 30px;">
            <img src="${logoSrc}" style="width: 80px; height: 80px; border-radius: 50%; margin-bottom: 10px;">
            <h1 style="margin: 0; color: #2563eb; font-size: 24px;">${nomeIgreja}</h1>
            <h2 style="margin: 5px 0; color: #64748b; font-size: 18px;">${nomeGrupo}</h2>
            <p style="font-size: 12px; color: #94a3b8;">Relatório Gerado em: ${new Date().toLocaleDateString('pt-br')}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr style="background-color: #f1f5f9;"><th colspan="2" style="padding: 10px; text-align: left; border: 1px solid #e2e8f0; color: #2563eb;">👥 LIDERANÇA</th></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; width: 30%;"><b>Líder:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.lider}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Vice-Líder:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.vice}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Secretário:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.secretario}</td></tr>
            
            <tr style="background-color: #f1f5f9;"><th colspan="2" style="padding: 10px; text-align: left; border: 1px solid #e2e8f0; color: #2563eb; padding-top: 20px;">🏠 REUNIÃO</th></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Anfitrião:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.anfitriao}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Endereço:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.endereco}</td></tr>
            
            <tr style="background-color: #f1f5f9;"><th colspan="2" style="padding: 10px; text-align: left; border: 1px solid #e2e8f0; color: #2563eb; padding-top: 20px;">📖 CONTEÚDO</th></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Tema:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.tema}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Versículo:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.versiculo}</td></tr>
            
            <tr style="background-color: #f1f5f9;"><th colspan="2" style="padding: 10px; text-align: left; border: 1px solid #e2e8f0; color: #2563eb; padding-top: 20px;">💰 FINANCEIRO</th></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Oferta Bruta:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">R$ ${dados.oferta}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>Taxa aplicada:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${dados.taxa}%</td></tr>
            <tr style="background-color: #eff6ff;"><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>TOTAL LÍQUIDO:</b></td><td style="padding: 8px; border: 1px solid #e2e8f0;"><b>${dados.total}</b></td></tr>
        </table>

        <div style="margin-top: 20px;">
            <b style="color: #2563eb;">👥 Membros Presentes:</b><br>
            <div style="white-space: pre-wrap; padding: 10px; border: 1px solid #e2e8f0; border-radius: 5px; margin-top: 5px; font-size: 14px;">${dados.membros}</div>
        </div>
    `;

    const opt = {
        margin: [15, 15],
        filename: `Relatorio_${nomeGrupo}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Gera o PDF a partir do elemento temporário
    html2pdf().set(opt).from(areaImpressao).save();
}
const elemento = document.getElementById('app-content');
    const opt = {
        margin: [10, 10],
        filename: `Relatorio_${nomeGrupo}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Esconde botões no PDF
    document.querySelector('.no-print').style.display = 'none';
    
    await html2pdf().set(opt).from(elemento).save();
    
    // Restaura botões
    document.querySelector('.no-print').style.display = 'flex';

