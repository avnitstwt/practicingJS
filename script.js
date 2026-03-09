function sum(...nums){
    return nums.reduce((curr,acc)=>curr+acc)
}


// console.log(sum(1,24,5,5,5,5,5,14))


function findMax(...nums){
    if(nums.length===0){
        return undefined
    }

    return nums.reduce((acc,curr)=>(curr>acc?curr:acc))
}


console.log(findMax(1,2,5,64,894,894,4,4,45,45,4,454,454,5,454,2,884,84,88546,454,9999))

function sumEven(...nums) {
  return nums
    .filter(n => n % 2 === 0) 
    .reduce((acc, curr) => acc + curr, 0);
}

console.log(sumEven(1, 2, 3, 4, 5, 6)); 
console.log(sumEven(1, 3, 5));          


function evenSum(...sum){
    return sum.filter(n=>n%2===0).reduce((acc,curr)=>acc+curr,0)
}

// console.log(evenSum(1,2,3,4,5,6,7,8,9,11,2,2,3,4,5,6,7,7,65,3,2,2));

