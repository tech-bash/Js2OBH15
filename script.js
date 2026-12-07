let arr =[1,2,3,4,5] 

for(let row = 1; row<=4; ++row) {
    let rows = ""
    for(let col = 4; col>=row ; --col) {
        rows  =  rows + "* "
    }
    console.log(rows)
}