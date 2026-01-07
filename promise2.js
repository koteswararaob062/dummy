function waitAndLog(message,delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(message);
                resolve();

            
        },delay);
    });
}
console.log("start");
waitAndLog("1st step done", 1000)
.then(()=> waitAndLog("2nd step done",1000))
.then(()=> waitAndLog("3rd step done",1000))
.then(()=> waitAndLog("4th step done",1000))
