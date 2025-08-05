var loanAmtInput = document.querySelector('#loanAmtInput')
var loanAmtRange = document.querySelector('#loanAmtRange')
var interestRateInput = document.querySelector('#interestRateInput')
var interestRateRange = document.querySelector('#interestRateRange')
var tenureInput = document.querySelector('#tenureInput')
var tenureRange = document.querySelector('#tenureRange')
var emi = document.querySelector('#emi')
var principal = document.querySelector('#principal')
var interest = document.querySelector('#interest')
var btnPrimary = document.querySelector('#btn-primary')
var btnSecond = document.querySelector('#btn-second')

loanAmtRange.addEventListener('input', function (){
    loanAmtInput.value = loanAmtRange.value
})
interestRateRange.addEventListener('input', function (){
    interestRateInput.value = interestRateRange.value
})
tenureRange.addEventListener('input', function (){
    tenureInput.value = tenureRange.value
})
loanAmtInput.addEventListener('input', function (){
    loanAmtRange.value = loanAmtInput.value
})
interestRateInput.addEventListener('input', function (){
    interestRateRange.value = interestRateInput.value
})
tenureInput.addEventListener('input', function (){
    tenureRange.value = tenureInput.value
})

function resetCalculator(){
    loanAmtInput.value = 20000
    loanAmtRange.value = 20000
    interestRateInput.value = 8
    interestRateRange.value = 8
    tenureInput.value = 3
    tenureRange.value = 3
    updateResults()
}

function calculateEMI(){
    var loanAmt = parseFloat(loanAmtInput.value)
    var rateTmp1 = parseFloat(interestRateInput.value)
    var tenure = parseInt(tenureInput.value)
    var monthlyRate = rateTmp1 / 100 / 12
    var numberOfEMIs = tenure * 12
    var emiValue = (loanAmt * monthlyRate * Math.pow(1 + monthlyRate, numberOfEMIs)) / (Math.pow(1 + monthlyRate, numberOfEMIs) - 1)

    emi.textContent = formatCurrency(emiValue)
    var totalAmount = emiValue * numberOfEMIs;
    principal.textContent = formatCurrency(loanAmt)
    interest.textContent = formatCurrency(totalAmount - loanAmt)
}

function formatCurrency(amount){
    return '₹ ' + amount.toLocaleString('en-IN',{
        maximumFractionDigits: 2,
        minimumFractionDigits: 2
    })
}

btnPrimary.addEventListener('click', calculateEMI)
btnSecond.addEventListener('click', resetCalculator)

resetCalculator()
