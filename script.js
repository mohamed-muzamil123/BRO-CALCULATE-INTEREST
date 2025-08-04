      // ... your original JavaScript stays here as-is
       let form1 = document.forms["form1"];

      let principleAmountError = document.getElementById("principleAmountError");
      let interestRateError = document.getElementById("interestRateError");
      let numberOfYearsError = document.getElementById("numberOfYearsError");
      let resultOfCalculation = document.getElementById("resultOfCalculation");

      principleAmountError.style.color = "red";
      interestRateError.style.color = "red";
      numberOfYearsError.style.color = "red";


      //Regex rules
      let principleAmountRegex = /^\d+$/;
      let interestRateRegexAndNumberOfYearRegex = /^(\d+(\.\d*)?|\.\d+)$/;

      function principleAmountKeyUp(){
        if(principleAmountRegex.test(form1[0].value)){
          principleAmountError.innerText = "";
          return true;
        }else if(isNaN(form1[0].value)){
          principleAmountError.innerText = "enter  amount only";
          return false;
        }else if(form1[0].value === ""){
           principleAmountError.innerText = "";
           return false;
        }else{
          if(!Number.isInteger(form1[0].value)){
             principleAmountError.innerText = "only enter integer number";
             return false;
          }
        }
      }


      function interestRateKeyUp(){
        if(interestRateRegexAndNumberOfYearRegex.test(form1[1].value)){
          interestRateError.innerText = "";
          return true;
        }else if(isNaN(form1[1].value)){
           interestRateError.innerText = "enter  amount only";
          return false;
        }else{
           interestRateError.innerText = "";
           return false;
        }
      }

      function numberOfYearsKeyUp(){
        if(interestRateRegexAndNumberOfYearRegex.test(form1[2].value)){
           numberOfYearsError.innerText = "";
          return true;
        }else if(isNaN(form1[2].value)){
           numberOfYearsError.innerText = "enter  amount only";
          return false;
        }else{
           numberOfYearsError.innerText = "";
           return false;
        }
      }
        
      form1.addEventListener('submit',function (e){
        e.preventDefault();
        
        if(!principleAmountKeyUp()){
            principleAmountError.innerText = "Enter the amount";
            resultOfCalculation.innerText = "";
        }else if(!interestRateKeyUp()){
          interestRateError.innerText = "Enter the interest";
          resultOfCalculation.innerText = "";
        }else if(!numberOfYearsKeyUp()){
          numberOfYearsError.innerText = "Enter the years";
          resultOfCalculation.innerText = "";
        }else{
          const Result = (Number(form1[0].value) * Number(form1[1].value) * Number(form1[2].value)) / 100;
          resultOfCalculation.innerText = Result;
          console.log("Interest is :"+Result);
        }
      

      });
       
