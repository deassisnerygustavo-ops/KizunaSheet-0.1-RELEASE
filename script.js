/* ==========================================
   KIZUNA ENGINE - Character Sheet MVP 0.1
========================================== */

const STORAGE_KEY = "kizuna-sheet-mvp-01";

/* ==========================
      BARRAS
========================== */

function atualizarBarra(atualID, maxID, barraID){

    const atual = Number(document.getElementById(atualID).value) || 0;
    const max = Number(document.getElementById(maxID).value) || 1;

    const porcentagem = Math.max(0, Math.min(100, (atual / max) * 100));

    document.getElementById(barraID).style.width = porcentagem + "%";

}

/* ==========================
      SALVAR
========================== */

function salvar(){

    const dados = {};

    document.querySelectorAll("input, textarea").forEach(campo=>{

        if(campo.type !== "file"){

            dados[campo.id] = campo.value;

        }

    });

    dados.imagem = document.getElementById("characterImage").src;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));

}

/* ==========================
      CARREGAR
========================== */

function carregar(){

    const dados = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if(!dados) return;

    for(const chave in dados){

        if(chave === "imagem") continue;

        const campo = document.getElementById(chave);

        if(campo){

            campo.value = dados[chave];

        }

    }

    if(dados.imagem){

        document.getElementById("characterImage").src = dados.imagem;

    }

}

/* ==========================
      FOTO
========================== */

document.getElementById("imageUpload").addEventListener("change",function(){

    const arquivo = this.files[0];

    if(!arquivo) return;

    const leitor = new FileReader();

    leitor.onload = function(e){

        document.getElementById("characterImage").src = e.target.result;

        salvar();

    }

    leitor.readAsDataURL(arquivo);

});

/* ==========================
      EXPORTAR
========================== */

document.getElementById("exportar").addEventListener("click",()=>{

    salvar();

    const dados = localStorage.getItem(STORAGE_KEY);

    const blob = new Blob([dados],{

        type:"application/json"

    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "personagem.json";

    link.click();

});

/* ==========================
      IMPORTAR
========================== */

document.getElementById("importar").addEventListener("click",()=>{

    document.getElementById("importFile").click();

});

document.getElementById("importFile").addEventListener("change",function(){

    const arquivo = this.files[0];

    if(!arquivo) return;

    const leitor = new FileReader();

    leitor.onload = function(e){

        localStorage.setItem(STORAGE_KEY,e.target.result);

        location.reload();

    }

    leitor.readAsText(arquivo);

});

/* ==========================
      EVENTOS
========================== */

document.querySelectorAll("input, textarea").forEach(campo=>{

    if(campo.type !== "file"){

        campo.addEventListener("input",()=>{

            atualizarBarra("hpAtual","hpMax","hpFill");
            atualizarBarra("eaAtual","eaMax","eaFill");

            salvar();

        });

    }

});

/* ==========================
      INICIALIZAÇÃO
========================== */

carregar();

atualizarBarra("hpAtual","hpMax","hpFill");
atualizarBarra("eaAtual","eaMax","eaFill");