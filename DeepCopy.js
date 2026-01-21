/*Hands-On 2: Deep Copy (Isolation & Safety Use Case)
---------------------------------------------------

🧪 Given Data:
                const order = {
                  orderId: "ORD1001",
                  customer: {
                    name: "Anita",
                    address: {
                      city: "Hyderabad",
                      pincode: 500085
                    }
                  },
                  items: [
                    { product: "Laptop", price: 70000 }
                  ]
                };

🎯 Task:
      1. Create a deep copy of order
      2. Modify in copied object:
            i. customer.address.city
            ii. items[0].price
            iii. Verify original object remains unchanged */
const order = {
    orderId: "ORD1001",
    customer: {
      name: "Anita",
      address: {
        city: "Hyderabad",
        pincode: 500085
      }
    },
    items: [
      { product: "Laptop", price: 70000 }
    ]
  };
  let deepCopy={...order};
  console.log(deepCopy)
  deepCopy.customer={...order.customer}
  deepCopy.customer.address={...order.customer.address}
  deepCopy.items=[...order.items]
  deepCopy.items[0]={...order.items[0]}
 deepCopy.customer.address.city="vijayawada"
 deepCopy.items[0].price=65000
 console.log("Original Object:",order)
 console.log("Copied Object:",deepCopy) 