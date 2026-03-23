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
    const nomeGrupo = document.getElementById('nome-grupo').value || 'Relatorio';
    
    // Validação Simples
    if(!document.getElementById('lider').value) {
        alert("Por favor, preencha pelo menos o nome do Líder.");
        return;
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
}