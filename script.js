const btn=document.querySelector('#btn')
const city=document.querySelector('#city')
const weather=document.querySelector('#weather')
const body = document.body
btn.addEventListener('click',async function(){
    if(city.value === ""){
    weather.innerText = "Enter a city name"
    return
}
  weather.innerHTML = `
<div class="spinner"></div>
<p>Loading Weather...</p>
`
    try{
       
    const cityName = city.value

        const response = await fetch(
            `https://wttr.in/${cityName}?format=j1`
        )
     
   const data=await response.json();
   let forecast = ""

for(let i = 0; i < 3; i++){

forecast += `
<div class="forecast-card">
    <p>${data.weather[i].date.slice(5)}</p>
    <h4>
        ${data.weather[i].maxtempC}° /
        ${data.weather[i].mintempC}°
    </h4>
</div>
`

}
   console.log(data.weather)
      if(!data.current_condition){
    weather.innerText = "City not found ❌"
    return
}
   console.log(data);
   console.log(data.current_condition[0].temp_C)
  const condition = data.current_condition[0].weatherDesc[0].value.toLowerCase()

let icon = "☀️"
body.style.background =
"linear-gradient(to right, #56ccf2, #2f80ed)"

if(condition.includes("cloud")){
    icon = "☁️"
    body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)"
}

else if(condition.includes("rain")){
    icon = "🌧️"
       body.style.background = "linear-gradient(to right, #4b79a1, #283e51)"
}
else if(condition.includes("snow")){
    icon = "❄️"
        body.style.background =
    "linear-gradient(to right, #e6dada, #274046)"

}
else if(condition.includes("thunder")){
    icon = "⛈️"
        body.style.background =
    "linear-gradient(to right, #232526, #414345)"

}
weather.innerHTML = `
<div class="icon">${icon}</div>

<div class="temp">
${data.current_condition[0].temp_C}°
</div>

<h2>${cityName}</h2>

<div class="condition">
${data.current_condition[0].weatherDesc[0].value}
</div>

<div class="details">

    <div class="card">
        <h3>💧 Humidity</h3>
        <p>${data.current_condition[0].humidity}%</p>
    </div>

    <div class="card">
        <h3>🌬 Wind</h3>
        <p>${data.current_condition[0].windspeedKmph} km/h</p>
    </div>
    <div class="card">
    <h3>🥵 Feels </h3>
    <p>${data.current_condition[0].FeelsLikeC}°C</p>
</div>
    
</div>
<div class="forecast">
    <h3>📅 Forecast</h3>

    <div class="forecast-container">
        ${forecast}
    </div>
</div>



`

    }
    catch(error){
        console.log('E: ',error);
        weather.innerHTML="No Such City Found"
        
    }
   

})
const locationBtn= document.querySelector('#locationBtn')
locationBtn.addEventListener('click',  async function(){
    weather.innerHTML = `
<div class="spinner"></div>
<p>Loading Weather...</p>
`
    console.log('clicked');
    
navigator.geolocation.getCurrentPosition(
   async function(position){
        console.log(position.coords.latitude)
        console.log(position.coords.longitude)
        const lat = position.coords.latitude
        const lon = position.coords.longitude  
        
        try{
          const respo = await fetch(
    `https://wttr.in/${lat},${lon}?format=j1`
)
            const dat= await respo.json();
            let forecast = ""

for(let i = 0; i < 3; i++){

    forecast += `
    <div class="forecast-card">
        <p>${dat.weather[i].date}</p>
        <h4>
            ${dat.weather[i].maxtempC}° /
            ${dat.weather[i].mintempC}°
        </h4>
    </div>
    `
}
            const condition = dat.current_condition[0].weatherDesc[0].value.toLowerCase()
            console.log(dat.nearest_area)
         
 const cityName =
dat.nearest_area[0].areaName[0].value

let icon = "☀️"

if(condition.includes("cloud")){
    icon = "☁️"
}
else if(condition.includes("rain")){
    icon = "🌧️"
}
else if(condition.includes("snow")){
    icon = "❄️"
}
else if(condition.includes("thunder")){
    icon = "⛈️"
}
weather.innerHTML = `
<div class="icon">${icon}</div>

<div class="temp">
${dat.current_condition[0].temp_C}°
</div>

<h2>📍 ${cityName}</h2>

<div class="condition">
${dat.current_condition[0].weatherDesc[0].value}
</div>

<div class="details">

    <div class="card">
        <h3>💧 Humidity</h3>
        <p>${dat.current_condition[0].humidity}%</p>
    </div>

    <div class="card">
        <h3>🌬 Wind</h3>
        <p>${dat.current_condition[0].windspeedKmph} km/h</p>
    </div>
    <div class="card">
    <h3>🥵 Feels</h3>
    <p>${dat.current_condition[0].FeelsLikeC}°C</p>
   
</div>

</div>
<div class="forecast">
    <h3>📅 Forecast</h3>

    <div class="forecast-container">
        ${forecast}
    </div>
</div>
`
            
        }
        catch(error){
            console.log('E: ',error);
            
        }
    }
)
})
city.addEventListener('keydown',function(event){
    if(event.key==='Enter'){
        btn.click();
    }
})