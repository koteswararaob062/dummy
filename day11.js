// function fetchData() {
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             const success =true;
//             if(success){
//                 resolve("Data fetched successfully");
//             }
//             else{
//                 reject("Failed to fetch data");
//             }

//         },2000)
//     })
// }
// fetchData()
// .then((Data)=>console.log(Data))
// .catch((error)=>console.log(error))

// function waitAndLog(message,delay){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             console.log(message);
//             resolve();

//         },delay)
//     });
// }
// console.log("start");
// waitAndLog("1st step done",1000)
// .then(()=>waitAndLog("2nd step done",1000)
// .then(()=>waitAndLog("3rd step done",1000)
// .then(()=>waitAndLog("4th step done",1000))));


// const checkage = new Promise((resolve,reject)=>{
//     const age=20;
//     if(age>=18){
//         resolve("Access granted");

//     }else{
//         reject("Access denied");
//     }
// });
// checkage
// .then((message)=>{
//     console.log(message);
// })
// .catch((error)=>{
//     console.log(error);
// });


function validateOrder(order) {
  return new Promise((resolve, reject) => {
    if (!order.customerId) {
      reject(new Error('Customer ID is required'));
    } else if (!order.items || order.items.length === 0) {
      reject(new Error('Order must contain items'));
    } else {
      console.log('✅ Order validated');
      resolve(order);
    }
  });
}

// 2. Check inventory availability
function checkInventory(order) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('📦 Inventory checked');
      order.inventoryVerified = true;
      resolve(order);
    }, 800);
  });
}

// 3. Process payment
function processPayment(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const paymentSuccess = Math.random() > 0.2; // 80% success rate
      if (paymentSuccess) {
        console.log('💳 Payment processed');
        order.paymentStatus = 'completed';
        resolve(order);
      } else {
        reject(new Error('Payment declined'));
      }
    }, 1200);
  });
}

// Execute the pipeline
validateOrder({
  customerId: 'cust789',
  items: [{ id: 'prod456', qty: 1 }]
})
.then(checkInventory)
.then(processPayment)
.then(order => {
  console.log('🎉 Order completed:', order);
})
.catch(err => {
  console.error('❌ Order failed:', err.message);
});
