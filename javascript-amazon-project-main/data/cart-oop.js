function Cart (cartObj) {
  const cart = {
    cartItem: undefined,
    loadFromStorage () {
      this.cartItem = JSON.parse(localStorage.getItem(cartObj)) || [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 1,
          deliveryOptionsId: '2'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionsId: '2'
        }
      ]
    },
    savedToLocalstorage () {
      localStorage.setItem(cartObj, JSON.stringify(this.cartItem))
    },
    addToCart (productId) {
      let matchingItem
      this.cartItem.forEach(item => {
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
          productId: productId,
          quantity: 1,
          deliveryOptionsId: '1'
        })
      }
      this.savedToLocalstorage()
    },
    removeFromCart (productId) {
      const newCartArray = []
      this.cartItem.forEach(cartItem => {
        if (cartItem.productId !== productId) {
          newCartArray.push(cartItem)
        }
      })
      this.cartItem = newCartArray
      this.savedToLocalstorage()
    },
    calculateCartQuantity () {
      let cartQuantity = 0

      this.cartItem.forEach(cartItem => {
        cartQuantity += cartItem.quantity
      })
      return cartQuantity
    }
  }
  return cart;
}
  
const cart = Cart('cart-oop')
const businessCart = Cart('business-cart-oop')

cart.loadFromStorage();
businessCart.loadFromStorage();

console.log(cart)
console.log(businessCart)