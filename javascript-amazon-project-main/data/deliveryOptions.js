export const deliveryOptions = [{
    id:'1',
    deliveryDate: 7,
    deliveryPrice:0
},
{
    id:'2',
    deliveryDate:3,
    deliveryPrice:499
},
{
    id:'3',
    deliveryDate:1,
    deliveryPrice:999
}];

export function getDeliveryOption(deliveryOptionId){
    let deliveryOption

    deliveryOptions.forEach(option => {
      if (option.id === deliveryOptionId) 
        deliveryOption = option
    })

    return deliveryOption || deliveryOptions[0] 
}