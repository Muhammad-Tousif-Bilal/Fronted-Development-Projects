const baseURL = "https://latest.currency-api.pages.dev/v1/currencies";

let dropDown = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("button");
let currFrom = document.querySelector(".from select");
let currTo = document.querySelector(".to select");
let msg = document.querySelector(".msg");

for(let select of dropDown){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode; 
        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        }else if(select.name === "to" && currCode === "PKR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {//Now element is select
    let currencyCode = element.value;
    let countryCode = countryList[currencyCode];
    newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img"); 
    img.src = newSrc;
}

btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let input = document.querySelector(".amount input");
    let inputVal = input.value;
    if(inputVal === "" || inputVal < 1){
        inputVal = 1;
        input.value = "1";
    }
    
    const URL = `${baseURL}/${currFrom.value.toLowerCase()}.json`;
  let response = await fetch(URL);//api send data
  let data = await response.json();//convert it into js object

  let rate = data[currFrom.value.toLowerCase()][currTo.value.toLowerCase()];//go in data then in usd then in pkr
  let finalAmount = (inputVal * rate).toFixed(2);

  msg.innerText = `${inputVal} ${currFrom.value} = ${finalAmount} ${currTo.value}`;
});

