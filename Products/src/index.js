import faker from 'faker';

let products = '';

for (let i=0; i < 10; i++) {
const name = faker.commerce.productName();
products += `<div class="product" id={${i}}>${name}</div>`;

}

document.querySelector('#dev-products').innerHTML = products;

console.log(products,'productsq');