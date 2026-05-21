const resultado = document.querySelector("#resultado"); //aqui estamos pegando todo o html presentes na classe resultado
const btnSave = document.querySelector("#btnSave");
const btnOpenModal = document.querySelector("#btnOpenModal");
const btnAtualizar = document.querySelector("#btnAtualizar");
const btnCancelar = document.querySelector("#btnCancelar");
const modalFormCadastro = document.querySelector("#modalFormCadastro");

const inputName = document.querySelector('input[id="nome"]');//aqui pegamos todo o html  onde o input tera id=nome
const inputEmail = document.querySelector('input[id="email"]');//aqui pegamos todo o html  onde o input tera id=email
const inputTelefone = document.querySelector('input[id="telefone"]');//aqui pegamos todo o html  onde o input tera id=telefone
const inputEstado = document.querySelector('input[id="estado"]');//aqui pegamos todo o html  onde o input tera id=estado
const inputCidade = document.querySelector('input[id="cidade"]');//aqui pegamos todo o html  onde o input tera id=cidade
const message = document.querySelector("#message");

//console.log(inputCidade)//usado para teste no console


const api = "http://localhost:4000/";// estamos criando uma constante chamada api // que armazena o endereço do nosso servidor local
console.log(api + "clientes");// usado para teste, nossa caminho adicionando clientes ao caminho

const loadData = async () => { // criamos uma constante chamada loadData // async permite usar await dentro da função // await faz o código esperar a requisição terminar // () => {} é uma arrow function
    const res = await fetch(api + "clientes"); // criamos uma constante chamada res // fetch faz uma requisição para a rota "clientes" da API // api guarda o endereço do servidor // await espera a requisição terminar
    const data = await res.json();// cria uma constante chamada data // await espera a conversão da resposta terminar // res.json() transforma a resposta em JSON
    //console.log(data)
    return data;// retorna o valor armazenado na constante data
    

};

const showData = async () =>{// criamos uma constante chamada showData // que recebe uma arrow function assíncrona // async permite usar await dentro da função
    const getAllClientes = await loadData();// criamos uma constante chamada getAllClientes // await espera a função loadData terminar // loadData() retorna os dados da API // o resultado é armazenado em getAllClientes
    
    const showClientes = getAllClientes.map(//Criamos uma constante chamada showClientes que irá armazenar o resultado do método map(). //O map() percorre todos os itens do array getAllClientes, transformando cada cliente em um bloco de HTML que será exibido na tela.
        (cliente) => { //Passamos cliente como parâmetro da arrow function // armazena temporariamente um cliente dentro da variável cliente e nao um array como em getAllClientes

            const dataFormatada = new Date( //Criamos uma constante chamada dataFormatada que irá armazenar a data formatada //new Date() cria um objeto de data no JavaScript.
                cliente.data_cadastro, //cliente.data_cadastro pega a data do cliente atual que está sendo percorrido no map().
            ).toLocaleDateString("pt-BR");//É um método (função) do JavaScript usado para formatar datas conforme a localização informada.
            return `<!-- O return retorna um template string contendo o HTML que será exibido na tela para cada cliente.  comentário -->
            <div class="row"> 
                <div class="col">${cliente.nome} </div>  <!-- usamos o {cliente.nome} para pegar o cliente atual esta armazenado no parametro cliente usando o .nome para pegar seu nome-->
                <div class="col">${cliente.email}</div>
                <div class="col">${cliente.telefone}</div>
                <div class="col">${cliente.cidade}</div>
                <div class="col">${cliente.estado}</div>
                <div class="col">${dataFormatada}</div>
                <div>
                    <button>Editar</button>
                    <button>Deletar</button>
                </div>
            </div>
            `;
        } 
    ).join("");//aqui estamos transformando os dados acima em string

    resultado.innerHTML = showClientes;// estamos colocando o HTML de showClientes dentro da div resultado // para aparecer na tela.
};

btnSave.addEventListener("click", async (e) =>{ //Quando o botão for clicado, execute essa função.”//async (e) =>{} arrow function assíncrona.
    e.preventDefault();//Isso impede o comportamento padrão do navegado, EX: carregamento da pagina
    const clienteData = {//// pega os valores dos inputs e cria um objeto
        nome: inputName.value,
        email: inputEmail.value,
        telefone: inputTelefone.value,
        cidade: inputCidade.value,
        estado: inputEstado.value,
    }

    const result = await fetch(api + "clientes", { //Aqui criamos uma constante chamada result que irá armazenar a resposta da requisição. //Usamos o await para esperar a requisição terminar antes de continuar o código. //O fetch() é usado para enviar a requisição para a API. //api + "clientes" monta o endereço da rota, por exemplo:http://localhost:4000/clientes
        method: "POST", //Aqui informamos o método da requisição.
        headers: {//Aqui usamos o headers para enviar informações extras da requisição.

            "Content-Type": "application/json"//"Content-Type": "application/json" informa ao servidor que os dados enviados estarão no formato JSON.
        },
        body: JSON.stringify(clienteData), //O body é o corpo da requisição, ou seja: a parte que contém os dados enviados para o servidor.   // O JSON.stringify() pega o objeto e transforma em texto no formato JSON.
    });

const res =  await result.json();//const res -> criamos uma constante chamada res // // await -> espera a operação terminar// result.json() -> pega os dados da resposta da API e converte o JSON em objeto JavaScript


message.innerHTML = `<div>${res.message}</div>`
;
inputName.value = "";
inputEmail.value = "";
inputTelefone.value = "";
inputEstado.value = "";
inputCidade.value = "";

setTimeout(() => {
    modalFormCadastro.classList.add("hide-modal");
    modalFormCadastro.classList.remove("show-modal");
}, 3000) //colocamos 3segundos em milesegundos 


});

btnOpenModal.addEventListener("click", () => {
    modalFormCadastro.classList.remove("hide-modal");
    modalFormCadastro.classList.add("show-modal");
    
});

btnCancelar.addEventListener("click", (e) => {
    e.preventDefault();
    modalFormCadastro.classList.add("hide-modal");
    modalFormCadastro.classList.remove("show-modal");
    
});



showData();//chama a funcao showdata



//async e await usamos para que o codigo na compilacao espera a resposta do banco de dados
//colocamos async na funcao que e a abertura da solicitacao ao banco e await e como se fosse para ate que retorne todos os dados do banco de dados