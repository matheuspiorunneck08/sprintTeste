const produto = {
    nome: 'mouse gamer',
    preco:89.90,
    categoria: 'informatica',
};

console.log(produto);
console.log(produto.nome);

// ###########

const nomes = ['Ana', 'Carlos', 'Marina'];

console.log(nomes);
console.log(nomes[0]);

// ##############

const produtos = [
    {
        nome:'teclado mecanico', 
        preco: 90.89,
        categoria:'Informatica',
    },{
        nome:'cadeira gamer', 
        preco: 990.89,
        categoria:'moveis'
    },{
        nome:'monitor 24', 
        preco: 1190.89,
        categoria:'Informatica'
    }

];

produtos.forEach((produto) => {
    console.log(produto.nome);
});
produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$ ${produto.preco}`);
});

const listaProdutos = document.getElementById('lista-produtos');

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
    <div class='card'>
    <h2>${produto.nome}</h2>
    <p><strong>Preco:</strong>${produto.preco}</p>
    <p><strong>Categoria:</strong>${produto.categoria}</p>
    </div>
    `;
})

alert('vai tomar no cu gustavo')