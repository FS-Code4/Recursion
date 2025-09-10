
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


//Move selected values into subarray
//Most likely recursion call function when done with single logic
function mergeSort(array) {
    if (array.length == 1) {return array};
    

    let midpoint = Math.floor(array.length/2)
    let leftHalf = array.slice(0,midpoint)
    let rightHalf = array.slice(midpoint)

    let leftSplit = mergeSort(leftHalf)
    let rightSplit = mergeSort(rightHalf)

    return merge(leftSplit, rightSplit)
}

//Will combine 2 arrays and sort them
function merge(left, right) {
    let sortedArray = []
    let i = 0
    let j = 0
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            sortedArray.push(left[i])
            i++;
        }
        else {
            sortedArray.push(right[j])
            j++;
        }
    }
    return sortedArray.concat(left.slice(i)).concat(right.slice(j))
}


console.log(mergeSort([3,2,1,13,8,5,0,1]))
console.log(mergeSort([105,79,100,110]))



