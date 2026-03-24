const loanAmount = document.getElementById("loanAmount");
const downPayment = document.getElementById("downPayment");
const years = document.getElementById("years");
const button = document.getElementById("Button1");
const div = document.getElementById("results");
let months = years*12;
let principle = loanAmount - downPayment;
let intrestRate = 0.0575;
let monthlyIntrestRate = intrestRate/12;
let monthlyPayment = ((monthlyIntrestRate * principle)/ (1- Math.pow(1+monthlyIntrestRate, -months)).toFixed(2));
let totalIntrestPaid = (monthlyPayment * months) - principle;
let remainder = principle;

button.addEventListener("click", function() {
    if (years === 30 || years === 15) {
        //add <p> element to div once per thing
        //moregage term years
        //intrest rate
        //loan amont after downpayment
        //total intrest paid
        //total morgage amount
        //monthly break down
        for (let i = 0; remainder === 0; i++) {
            remainder -= monthlyPayment;
            let intrestPaid = remainder * monthlyIntrestRate;
            //create <p> element in div for each month and append to div?????
            // Month + "i" + ":"+ "Payment " + monthlyPayment + "Intrest" + "intrestPaid" + "Reamining" + remainder
        }
    } else {
        window.alert("Morgage term years can only be 15 or 30")
    }
});