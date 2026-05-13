import { mount} from  'products/ProductsIndex';
import {cartMount} from  'cart/CartShow';
//previously for div mount but as for  mount function exported
// import 'products/ProductsIndex';


mount(document.querySelector('#my-products'))
cartMount(document.querySelector('#dev-carts'))


console.info('Container');
console.info('CartsIndex');