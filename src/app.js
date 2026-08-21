let myName = document.querySelector("#inp-1");
let myHeight = document.querySelector("#inp-2") ;
let myWeight = document.querySelector("#inp-3");
let submitBtn= document.querySelector("#_btn");
let myForm = document.querySelector("form");
let myResult = document.querySelector(".result")




// weight =a , height =b;
const BMI = (a,b)=> {
const myBMI = a / (b * b);
return myBMI;

}



myForm.addEventListener("submit", (e)=>{
e.preventDefault();


    if(myHeight.value !=="" && myWeight.value!==""){
        const height = Number(myHeight.value.trim());
        const name = myName.value.trim();
        const weight = Number(myWeight.value.trim());
        const result = BMI(weight,height);
        let finalBMI = document.createElement("h1");
        finalBMI.innerHTML= `Hello ${name}, Your BMI is <br>${result.toFixed(1)}`;
        myResult.innerHTML="";
let statusPara= document.createElement("p");
if(result.toFixed(1)<=18.5 && result.toFixed(1)>0){
    statusPara.textContent=`You are underweight`;
    
}
else if(result.toFixed(1)>=18.5 && result.toFixed(1)<=24.9){
    statusPara.textContent=`You are of healty Weight`;
    
}
else if(result.toFixed(1)>=25.0 && result.toFixed(1)<=29.9)
    {
        statusPara.textContent=`You are overWeight`;
        
    }
    else if(result.toFixed(1)>=30.0)
        {
            statusPara.textContent=`You are Obese`
            
        }
        else{
            statusPara.textContent=`Invalid!`;
            
        }
        myResult.appendChild(finalBMI);
        myResult.appendChild(statusPara);
        
        
        
    }
    else{
        alert("Enter valid height & weight!");    
    }
    myHeight.value="";
    myName.value="";
    myWeight.value="";

});





