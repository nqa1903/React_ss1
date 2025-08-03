function checkParity(a){
    let n = Number(a);
    if(isNaN(n)){
        return "a is not number";
    }else if(a % 2 == 0){
        return `${a} is an even number`;
    }else{
        return `${a} is odd`;
    }
};
console.log(checkParity(10));