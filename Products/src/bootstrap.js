import faker from 'faker';


const mount = (element) => {
let products = '';

for (let i=0; i < 10; i++) {
const name = faker?.commerce?.productName();
products += `<div class="product" id={${i}}>${name}</div>`;

}

// document.querySelector('#dev-products').innerHTML = products;
//Many other framweok
//ReactDOM.render(<App/>,'el')
element.innerHTML = products;
console.log(products,'prductremote');
};

console.log('fakerSCope',process.env.NODE_ENV);
if (process.env.NODE_ENV !== 'development') {
console.log('test');
//how can we know if the  app is running isolated eith by div or flags
const el = document.querySelector('#dev-products');

//Assuming our container doest have an element with id  'dev-products'...
if (el){
//We are probably running in isolation.
mount(el);
}

}

export {mount}  ;
