// create a text field
function getInput(placeholder, type, className) {
    let input = document.createElement("input")
    input.placeholder = placeholder
    input.type = type
    input.classList.add(className)
    return input
}

// create div for text field
let box = document.createElement("div")
box.classList.add("box")

// create title
let title = document.createElement("h1")
title.classList.add("title")
title.textContent = "Registration"

// create surname block
let surnameInpWrap = document.createElement("div")
surnameInpWrap.classList.add("field-wrap")
let surnameInp = getInput("Surname", "text", "text-field")
let surnameErrorLabel = document.createElement("label")
surnameErrorLabel.classList.add("error")
surnameInpWrap.append(surnameInp, surnameErrorLabel)


// create name block
let nameInpWrap = document.createElement("div")
nameInpWrap.classList.add("field-wrap")
let nameInp = getInput("Name", "text", "text-field")
let nameErrorLabel = document.createElement("label")
nameErrorLabel.classList.add("error")
nameInpWrap.append(nameInp, nameErrorLabel)

// create age block
let ageInpWrap = document.createElement("div")
ageInpWrap.classList.add("field-wrap")
let ageInp = getInput("Age", "number", "text-field")
let ageErrorLabel = document.createElement("label")
ageErrorLabel.classList.add("error")
ageInpWrap.append(ageInp, ageErrorLabel)

// create email block
let emailInpWrap = document.createElement("div")
emailInpWrap.classList.add("field-wrap")
let emailInp = getInput("Email", "email", "text-field")
let emailErrorLabel = document.createElement("label")
emailErrorLabel.classList.add("error")
emailInpWrap.append(emailInp, emailErrorLabel)

// create password block
let passwordInpWrap = document.createElement("div")
passwordInpWrap.classList.add("field-wrap")
let passwordInp = getInput("Password", "password", "text-field")
let passwordErrorLabel = document.createElement("label")
passwordErrorLabel.classList.add("error")
passwordInpWrap.append(passwordInp, passwordErrorLabel)


// create checkbox block
let conditionLabelWrap = document.createElement("div")
conditionLabelWrap.classList.add("field-wrap")
let conditionLable = document.createElement("label")
conditionLable.classList.add("condition")
let conditionInp = document.createElement("input")
conditionInp.type = "checkbox"
let conditionSpan = document.createElement("span")
conditionSpan.textContent = "Agree with conditions?"
conditionLable.append(conditionInp, conditionSpan)

let conditionErrorLabel = document.createElement("label")
conditionErrorLabel.classList.add("error")
conditionLabelWrap.append(conditionLable, conditionErrorLabel)

// create Btn
let regBtn = document.createElement("button")
regBtn.classList.add("btn")
regBtn.textContent = "Registration"


regBtn.onclick = function () {
    // get inputs
    let surnameValue = surnameInp.value
    let nameValue = nameInp.value
    let ageValue = Number(ageInp.value)
    let emailValue = emailInp.value
    let passwordValue = passwordInp.value
    let conditionValue = conditionInp.checked

    let validationResult = false

    // SURNAME VALIDATION
    surnameErrorLabel.textContent = ""
    if (surnameValue === "") {
        surnameErrorLabel.textContent = "Enter your surname"
        validationResult = true
    } else if (surnameValue.length <= 1) {
        surnameErrorLabel.textContent = "Enter your full surname"
        validationResult = true
    }

    // NAME VALIDATION
    nameErrorLabel.textContent = ""
    if (nameValue === "") {
        nameErrorLabel.textContent = "Enter your name"
        validationResult = true
    } else if (nameValue.length <= 1) {
        nameErrorLabel.textContent = "Enter your full name"
        validationResult = true
    }

    // AGE VALIDATION
    ageErrorLabel.textContent = ""
    if (ageValue === 0) {
        ageErrorLabel.textContent = "Enter your age"
        validationResult = true
    } else if (ageValue < 14) {
        ageErrorLabel.textContent = "You are too young"
        validationResult = true
    }

    // EMAIL VALIDATION
    emailErrorLabel.textContent = ""
    if (emailValue === "") {
        emailErrorLabel.textContent = "Enter your email"
        validationResult = true
    } else if (emailValue.length < 6) {
        emailErrorLabel.textContent = "Enter your full email"
        validationResult = true
    }

    // PASSWORD VALIDATION
    passwordErrorLabel.textContent = ""
    if (passwordValue === "") {
        passwordErrorLabel.textContent = "Enter your password"
        validationResult = true
    } else if (passwordValue.length < 6 || passwordValue.includes("_") === false) {
        passwordErrorLabel.textContent = "Enter strong password"
        validationResult = true
    }

    // CONDITION VALIDATION
    conditionErrorLabel.textContent = ""
    if (conditionValue === false) {
        conditionErrorLabel.textContent = "You are not agree with conditions"
        validationResult = true
    }

    // If validation failed, stop
    if (validationResult) {
        return
    }

    // Success
    alert(`${surnameValue} ${nameValue} Congrats with your registration!`)
}


// create field for Name
box.append(title, surnameInpWrap, nameInpWrap, ageInpWrap, emailInpWrap, passwordInpWrap, conditionLabelWrap, regBtn)
document.body.append(box)

// let str = "hi"
// console.log(str.length);


// let str = "hello_"
// let result = str.includes("o")
// console.log(result); // -> true
