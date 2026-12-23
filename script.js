let arr = [1,1,2,2,2,2,3,3,3,4,4,5,6]

let nums = new Set(arr);

// nums.add(5)
// nums.add(6)
// nums.add(7)
// nums.add(7)
// nums.add(5)
// nums.add(8)
// nums.delete(2)

let uniq = [...nums]

// for(let i = 0; i<uniq.length; ++i){
//     console.log(uniq[i])
// }

console.log(nums)
console.log(uniq)


// how will we iterate the set, because set is treated as an object
// for(let val of nums) {
//     console.log(val)
// }

console.log(nums.size)
// console.log(nums)