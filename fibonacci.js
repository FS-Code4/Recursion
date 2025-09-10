function fibs(n) {
    let array = []
    for (i=0; i < n; i++) {
        if (i < 2) {
            array.push(i)
        }
        else {
            let value = (array[i-1] + array[i-2])
            array.push(value)
        }
    }
    return array
}

console.log(fibs(8))


function fibsRec(n) {
    if (n <= 0) return []
    if (n === 1) return [0]
    if (n === 2) return [0,1]


    let previous = fibsRec(n-1)
    previous.push(previous[n-2] + previous[n-3])
    return previous
    
}

console.log(fibsRec(8))