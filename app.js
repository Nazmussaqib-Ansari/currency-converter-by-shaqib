// const base_URL =
// "https://api.frankfurter.app/latest?amount=100&from=USD&to=INR"

const input = document.querySelector("input");
const dropdowns = document.querySelectorAll(".box select");
const fromCurr=document.querySelector("#left select");
const toCurr = document.querySelector("#right select");
const msg = document.querySelector(".msg");
const btn= document.querySelector(".btn")

for (select of dropdowns) {
  for (currCode in countryList) {
    // console.log(currCode, countryList[currCode]);
    let newOption=document.createElement("option");
    newOption.innerHTML=currCode
    newOption.value= currCode;
   if(select.name==="from" && currCode==="USD"){
    newOption.selected="selected"
   }else  if(select.name==="to" && currCode==="INR"){
    newOption.selected="selected"
   }
    select.append(newOption);
  }

  select.addEventListener("change",(e)=>{
    updateFlag(e.target);
   
  });
}

const updateFlag=(element)=>{
    let currCode=element.value;  // element= option
    let countryCode=countryList[currCode];

    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;

   let img= element.parentElement.querySelector("img");
  img.src=newSrc

//   console.log(countryCode)
}

btn.addEventListener("click",async(evt)=>{
  evt.preventDefault();
   let amtVal= input.value;
   if(amtVal==="" || amtVal<=0){
    input.value="1"
   }

   let base_URL =`https://api.frankfurter.app/latest?amount=${amtVal}&from=${fromCurr.value}&to=${toCurr.value}`;
   let response=await fetch(base_URL);
   let data= await response.json();

   let rate= data.rates
    // console.log(fromCurr.value,toCurr.value)

    msg.innerText=`${amtVal} ${fromCurr.value} = ${rate[toCurr.value]} ${toCurr.value}`

})
