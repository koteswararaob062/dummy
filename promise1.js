function fetchData() {
    return new  Promise((resolve,reject) => {
        setTimeout(() => {
            const success =true;
            if (success) {
                resolve("Data fetched successfully");
            } else {
                reject("Failed to fetch the data");
            }
        },2000)
    });
}
fetchData()
.then((data) => console.log(data))
.catch((data) => console.log(data));
