// promise all example
function processsSingleOrder(orderId){
    return new Promise(resolve => {
        const processTime = 500 + Math.random()*100+2000;
        setTimeout(()=>{
            resolve({
                orderId,
                status:'processed',
                processTime:Math.round(processTime)
            });
        },processTime)
    });
}
const orderBatch = ['order101','order102','order103','order104'];

// prrocees all order in parallel
Promise.all(orderBatch.map(processsSingleOrder))
.then(results => {
    console.log("all orders are processed");
    console.table(results);
    
})
    
.catch(error => {
    console.error('Batch process failed:',error);
});


