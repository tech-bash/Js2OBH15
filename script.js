// map

let mp = new Map();

mp.set( 1 , "Pavan")
mp.set(2, "hemant")
mp.set(1, "shourya")
mp.set(2, "aamir")
mp.set(3, "kartik")


for(let [key] of mp) {
    console.log(mp.get(key))
}


arr = [1,2,3,4,4,4,4,4,5,5,6,6,1,2,1]
// print me the frequencies of each number in this array
// 1 - 3
// 2 - 2
// 3 - 1
// let res = new Map();
// for(let i of arr){
//     res.set(i, (res.get(i) || 0)+1)
// }console.log(res)



let result = [1,2,3,4,4,5,10];

let ans = new Array(11).fill(0)
// indexes of ans array is my elements of result arrary

ans[result[6]]++ // ans[10] = ans[10] + 1

console.log(ans)