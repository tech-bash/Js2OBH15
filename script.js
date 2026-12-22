let arr = [1,2,3,4,5,6,7,8,9,10]

let left = 0;
let right = arr.length -1

let target = 9

while(left <= right) {
    let mid = left +  Math.floor((right - left)/2)

    if(arr[mid] === target){
        console.log("found at, ", mid);
         break;
    }

    else if(arr[mid] < target){
        left = mid + 1;
    }

    else right = mid -1;
}



// for(int i = 1; i <= n; i *= 2) {
//     for(int j = 1; j <= n; j += i) {
//       // do some O(1) operation
//     }
// }


left = 0
right = 10 ^ 9 == 10 ** 9

// consider the case where left = mid + 1