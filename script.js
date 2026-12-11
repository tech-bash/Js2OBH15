// 


/// matrix -> arrangement of elements in rows and columns form
let n = 3;
let matrix = []

// matrix.push([0,0,0]) // first row
// matrix.push([0,0,0])
// matrix.push([0,0,0])

num = 1
for(let row = 1; row <=n; ++row){
    // we are at ith row and we want to fill the columns corresponding to that row
    let new_row = [] // an array, empty array

    for(let col =1; col<=n; ++col){
        new_row.push(num)
        num++;
    } // upto n colums elements will be filled
    matrix.push(new_row)
}



console.log(matrix[2][1])