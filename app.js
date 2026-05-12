    const prompt = require('prompt-sync')()

        let hamburgueria = [];

function exibirmenu(){
            console.log('\n Menu da hamburgueria');
            console.log('1 - Adicionar 🍔'); //CREATE
            console.log('2 - Listar 📋');    //READ
            console.log('3 - Alterar');   //UPDATE
            console.log('4 - Deletar 🗑');   //DELETE
            console.log('5 - Sair ❌');
}
// exibirmenu()

//Adicionar
function adicionarHamburguer(){
    const nome = prompt('Nome do Hambúrguer: ')
    const preco = parseFloat(prompt('Preço do hamburguer: '))

                hamburgueria.push({nome, preco})

            console.log('Hambúrguer Adicionado com sucesso! ')
}

function verHamburgueres(){
    if(hamburgueria.length === 0){
            console.log('Nehum Hambúrguer encontrado')
        return;
    }
            console.log('\n=== Lista de hambúrgueres ===')
    for(let cont = 0; cont < hamburgueria.length; cont ++){

        let hamburguer = hamburgueria[cont]
            console.log(`${cont +1} Nome: ${hamburguer.nome} , Preço: R$ ${hamburguer.preco}`)
    }
}
adicionarHamburguer();
adicionarHamburguer();
adicionarHamburguer();
verHamburgueres()