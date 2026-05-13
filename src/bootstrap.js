import faker from 'faker';


const cartMount = (element) => {
const cartText = `<div>You have ${faker.random.number()} items in your cart</div>`

console.info('ff',cartText)

element.innerHTML = cartText;
}


if (process.env.NODE_ENV !== 'development') {
console.log('test');
//how can we know if the  app is running isolated eith by div or flags
const el = document.querySelector('#dev-carts');

//Assuming our container doest have an element with id  'dev-carts'...
if (el){
//We are probably running in isolation.
cartMount(el);
}

}


export {cartMount};