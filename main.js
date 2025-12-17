const agenda = document.getElementById('cad-agenda');
let linhas = '';

/* Emogis de TEL. CELULAR e de TEL. FIXO */
const eCelular = '<img src="./images/celular.png" alt="Telefone celular" />';
const eTelFixo = '<img src="./images/telefone-fixo.png" alt="Telefone fixo" />';



agenda.addEventListener('submit', function(e) {
    e.preventDefault();


    addLinha();
    atualizaAgendaTelefonica();
    /*
    alert(`Nome: ${nomeAgenda.value} - Telefone: ${telAgenda.value}`);
   
    */
  
});   

function addLinha() {

    const nomeAgenda = document.getElementById('nome-agenda');
    const telAgenda = document.getElementById('numero-agenda');

    

    let linha = '<tr>';
    linha += `<td>${nomeAgenda.value}</td>`;
    linha += `<td>${telAgenda.value}</td>`;
    linha += `<td>${telAgenda.value[2] == 9 ? eCelular : eTelFixo}</td>`;
    linha += '</tr>';

    linhas += linha;
    
/* Limpa os campos após inserir  */
    nomeAgenda.value = '';
    telAgenda.value = '';
   
};

function atualizaAgendaTelefonica() {
    /* Inserindo o conteudo na tabela através do inerHTML */
    const myTable = document.querySelector('tbody');
    myTable.innerHTML = linhas; /* removi  elemento linha e coloquei linhas  */
};

