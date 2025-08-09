export let cart = JSON.parse(localStorage.getItem('cart')) || [
  {
    productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity:2,
    deliveryOptionsId: '2'
  },
  {
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity:1,
    deliveryOptionsId: '2'
  }
]

function savedToLocalstorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function addToCart(productId){
  
let matchingItem
    cart.forEach(item => {
      if (productId === item.productId) {
        matchingItem = item
      }
    })
    const quantitySelector = document.querySelector(
      `.js-quantity-selector-${productId}`
    )
    const quantity = Number(quantitySelector.value)

    if (matchingItem) {
      matchingItem.quantity += quantity
    } else {
      cart.push({
        productId:productId,
        quantity:2,
        deliveryOptionsId:'1'
      });
    }
    savedToLocalstorage()
}

export function removeFromCart(productId){
  const newCartArray = [];
  cart.forEach((cartItem)=>{
    if(cartItem.productId !== productId){
      newCartArray.push(cartItem)
    }
  })
  cart = newCartArray
  savedToLocalstorage()
}
export function calculateCartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  return cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.quantity = newQuantity;

  savedToLocalstorage();
}

export function updateDeliverOption(deliveryOptionId, productId){
  let matchingItem
   cart.forEach((cartItem)=>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
   })
   
   matchingItem.deliveryOptionsId = deliveryOptionId;

   savedToLocalstorage();
}