// 


/// matrix -> arrangement of elements in rows and columns form
let n = 3;
// let matrix = []

// // matrix.push([0,0,0]) // first row
// // matrix.push([0,0,0])
// // matrix.push([0,0,0])

// num = 1
// for(let row = 1; row <=5; ++row){
//     // we are at ith row and we want to fill the columns corresponding to that row
//     let new_row = [] // an array, empty array

//     for(let col =1; col<=n; ++col){
//         new_row.push(num)
//         num++;
//     } // upto n colums elements will be filled
//     matrix.push(new_row)
// }





function index(matrix, r, c, maxi) { // param
     //console.log(maxi)
    result = []

    for(let col = 0; col <matrix[0].length; ++col){
        sum = 0
        for(let row =0; row<matrix.length; ++row){
            // if(matrix[row][col] > maxi){
            //     maxi = matrix[row][col]
            //     i = row
            //     j = col
            // }   
            
            sum = sum + matrix[row][col]
        }    
        result.push(sum)
    }

    return result
}

let matrix = [
    [1, 12, 15, 11],
    [15, 16, 7 , 8],
    [19, 18, 14, 8]
]

console.log(matrix)

let maxi = -Infinity;

let answer = index(matrix, 3, 4, maxi)

// console.log(matrix.length) // the number of rows you have
// console.log(matrix[2].length) // the number of columns u have

console.log("array containing the sum of each row-> " + answer)