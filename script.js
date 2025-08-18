const all = document.getElementById('all')
const increase = document.getElementById('map')
const reduce = document.getElementById('reduce')
const filter = document.getElementById('filter')
const ul = document.getElementById('ul')
let myList = ''

function formatCurrency(value){
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}

function forAllItens(array) {
  myList = ''
  array.forEach(product => {
    myList += `
    <li>
      <img src=${product.src}>
      <h5>${product.name}</h5>
      <p>${formatCurrency(product.price)}</p>
    </li>
    `
  })
  ul.innerHTML = myList
}

function mapAllItens() {
  const newArray = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9
  }))
  forAllItens(newArray)
}

function reduceAllItens() {
  menuOptions.reduce((acc, product) => {
    myList = acc + product.price
    return myList
  }, 0)

  ul.innerHTML = `
<div style='display: flex; justify-content: center;  align-items: center;'>
<p style='background-color:white;padding: 20px; border-radius: 10px;  font-size: 20px;'>A Soma dos Produtos é:<strong>R$ ${formatCurrency(myList)}</strong></p>
</div>
`
}

function filterAllItens(){
  const newArray = menuOptions.filter(products => products.vegan === true)
  forAllItens(newArray)
}


all.addEventListener('click', () => forAllItens(menuOptions))
increase.addEventListener('click', mapAllItens)
reduce.addEventListener('click', reduceAllItens)
filter.addEventListener('click', filterAllItens)