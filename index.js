function mergeSort(array) {
    if (array.length == 1) {return array};
    

    let midpoint = Math.floor(array.length/2)
    let leftHalf = array.slice(0,midpoint)
    let rightHalf = array.slice(midpoint)

    let leftSplit = mergeSort(leftHalf)
    let rightSplit = mergeSort(rightHalf)

    return merge(leftSplit, rightSplit)
}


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



