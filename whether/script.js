const fetchData = async(cityname)=>{
    const APIkey = '93b1aad70744392b6c6cb1496d31f702'
    const error = document.getElementById("error");
    const output = document.getElementById("output");

    const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${APIkey}&units=metric`);
    if(!response.ok){
        error.textContent='failed to fetch'
        return
    }
    const data= await response.json()
    console.log(data)
    output.innerHTML = `
    <h1>${data.name}</h1>
    <h1>${data.main.temp}°C</h1>

    `
}

const callerFun = ()=>{
    const searchInput = document.getElementById("searchInput").value.trim();
    const error=document.getElementById("error") 
    error.style.color = 'red'
    if(!searchInput){
        error.textContent = "enter city name"
        return
    }
    console.log(searchInput)
    fetchData(searchInput)
}