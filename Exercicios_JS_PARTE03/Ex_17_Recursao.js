function recursividade(num) {
    if (num >= 0) {
        console.log(num);
        num--
        recursividade(num)
    } else{
        return
    }
    
}

recursividade(5)