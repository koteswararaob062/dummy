const checkage = new Promise((resolve,reject) =>{
    const age =15;
    if (age>=18){
        resolve("Access granted");
    
    }else{
        reject("Access denied");
    }
});
checkage
.then((message) => {
    console.log(message);
    
})
.catch((error) => {
    console.log(error);
    
});