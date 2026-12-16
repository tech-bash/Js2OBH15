let arr = [4,5,6,7,8,1,2,3]
let str = "leetcode"

// let result = [] // array of arrays 2d array

// //wap to count the number of substrings that will be formed from "leetcode"
// for(let i = 0; i< arr.length; i++) {
//         let value = [] // substring
        
//     for(let j = i ; j< arr.length; ++j) {
//         // add the elements in the value array
//         // value = [...arr[j]]
//         value.push(arr[j])
//         result.push([...value])
//     }

// }

// console.log(result)

//let result = [...arr] // spread operator is giving us copy of the original array

let answer = []
for(let i = 0; i<arr.length; ++i) {
    let result = []
    for(let j = i; j<arr.length;++j){
        result.push(arr[j])
        answer.push(result.slice())
    }   
}

console.log(answer)

for(let i =0; i<answer.length; ++i){
     sum = 0
    for(let j= 0; j<answer[i].length; ++j){
        sum += answer[i][j]
    }
    if(sum == t){
        result.push(answer[i])
    }
}

 for(int i = 1; i <= n; i *= 2) {
    for(int j = 1; j <= n; j += i) {
      // do some O(1) operation
    }
  }

let arr1 = [1,2,3,4,5]

console.log(arr[4])
