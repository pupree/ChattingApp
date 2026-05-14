const emailPattern = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

const passwordPattern = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,10}$/;

const isEmailvalid = (email = "gulshan.pupry@gmail.com")=>{
    return emailPattern.test(email.toLowerCase());
}

const userNameValidator = (userName = "Gulshan Pupry") =>{
    if (userName.length >= 5 && userName.length <= 20){
        return true;
    }else{
        return false;
    }
}

const passwordisValid = (password) =>{
    return passwordPattern.test(password);
}


export {isEmailvalid, userNameValidator, passwordisValid};