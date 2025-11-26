

 const containerEl = document.getElementById("container-card");
// const myCard = document.getElementById("newWorker")
const apiURL="https://boolean-teachers.github.io/mock/api/members/";

axios
.get(apiURL)
.then(result=>{
    
     console.log(result.data)
     addCard(result.data)
}).catch(err =>{
    console.log("Errore:",err.message)
}).finally(() =>{
    console.log("ciclo terminato");
})
   
console.log("ciclo non terminato");
function addCard (arrey) {
  

for (let i = 0; i < arrey.length; i++) {
  const element = arrey[i];

  const card = `<div class="card mb-3 ml-4" style="max-width: 340px;">
  <div class="row g-1">
    <div class="col-md-4">
      <img src="${element.img}" class="img-fluid rounded-start" alt="...">
    </div>
    <div class="col-md-8">
      <div class="card-body bg-dark pb-0">
        <h5 class="card-title text-white"><strong>${element.name}</strong></h5>
        <p class="card-text text-white pb-1
        ">${element.role}</p>
        <p class="card-text"><small class="text-primary mb-1">${element.email}</small></p>
      </div>
    </div>
  </div>
</div>`;
  containerEl.innerHTML += card;
}}

