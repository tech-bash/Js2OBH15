// // let arr =[1,2,3,4,5] 

// // let n = 15

// // let num = 1;

// // for(let row = 1; row<=5; ++row) {
// //     let rows = ""
// //     // the first for loop will be used for adding spaces
// //     for(let col = 1; col<= row; ++col) { 
// //         rows  =  rows + num + "";
// //         num++;
// //     }

// //     // that means we need number of colums + 1 to print all the columns for the
// //     // first row, similarly, we can do for all the other rows ..

// //     // the second for loop will be used for printing the stars or placing the stars
// //     // you have to place the star at n - row

// //     console.log(rows)
// // }

// let num  = 1;

// let num  = 1;

// for(let row = 5 ; row >= 1 ; row--){
//     let pattern ="";
//     for(let k = 5; k >= row ; k--){
//         pattern += " "
//     }
//     for(let col = 1 ; col <= row ;col++){
//         pattern += num + " "
//         num++
//     }
//     console.log(pattern)
// }

//  * * * * * *
//  *         *
//  *         *
//  *         *
//  * * * * * * 


// 1. we'll seperate first and last line using if
// 2. we'll print one star and spaces using for loop then print star at the end
// console.log(the pattern)

// let n = 7

// for(let i = 1; i<= n; ++i) {
//     pattern = ""
//     for(let j = 1; j<= n; ++j) {
//         // first row, first col, last row last col
//         if(i ==1 || i == n || j == 1 || j == n){
//             pattern += "* "
//         }
//         else pattern += "  "
//     }
//     console.log(pattern)
// }

//   *
//   *  *
//   *  *  *
let n=5;
for(let i=1;i<=n;i++){
    let row="";
    for(let j=1;j<=n + i -1;j++){
        if(i==n|| j=== n + i - 1||  j == n - i + 1){
            row+="* ";
        }else{
            row+="  ";
        }
    }
    console.log(row);
}