const searchInput=document.getElementById("search-input")
const searchBtn=document.getElementById("search-button")

const creatureName=document.getElementById("creature-name")
const creatureId=document.getElementById("creature-id")
const creatureWeight=document.getElementById("weight")
const creatureHeight=document.getElementById("height")
const creatureTypes=document.getElementById("types")
const creatureHp=document.getElementById("hp")
const creatureAttack=document.getElementById("attack")
const creatureDefense=document.getElementById("defense")
const creatureSpecialAttack=document.getElementById("special-attack")
const creatureSpecialDefence=document.getElementById("special-defense")
const creatureSpeed=document.getElementById("speed")
const creatureDescription=document.getElementById("creature-description")
const url=`https://rpg-creature-api.freecodecamp.rocks/api/creature`


const fetchData= async ()=>{
  try{
    const res= await fetch(`${url}/${searchInput.value}`)
    const data= await res.json()
    console.log(data)
    creatureTypes.innerHTML=""
    update(data)
  }
  catch(err){
    alert("Creature not found")
    console.log(err)
  }     
}
const update=(obj)=>{
  const {id,name,weight,height,special,stats,types}=obj
  creatureName.textContent=name
  creatureId.textContent=`#${id}`
  creatureWeight.textContent=weight
  creatureHeight.textContent=height

  creatureHp.textContent=stats[0].base_stat
  creatureAttack.textContent=stats[1].base_stat
  creatureDefense.textContent=stats[2].base_stat
  creatureSpecialAttack.textContent=stats[3].base_stat
  creatureSpecialDefence.textContent=stats[4].base_stat
  creatureSpeed.textContent=stats[5].base_stat
  
   types.forEach((element)=>{
    const divElement=document.createElement('div')
    divElement.innerText=element.name.toUpperCase()
    divElement.style.width= '5 px'
    divElement.style.height='5 px'
    divElement.style.backgroundColor='yellow'
    creatureTypes.appendChild(divElement)
  }) 
  const pElement1=document.createElement('p')
  pElement1.textContent=special.name
  creatureDescription.appendChild(pElement1)
  const pElement2=document.createElement('p')
  pElement2.textContent=special.description
  creatureDescription.appendChild(pElement2)
}
searchBtn.addEventListener('click',fetchData)