// function rev(sentence){
//     const words = sentence.split(' ');
//     const rever = words.map(word=>{
//         return reverse(word)
//     })
//     return rever.join(' ')
// }

// function reverse(str,index=str.length-1,res=''){
//     if(index < 0) return res
    
//     return reverse(str,index-1, res+str[index])
// }
// console.log(rev('hello world'))


// wITHOUT ANY INBUILT METHODS //

function reverse(str){
    let word = "";
    let result = "";

    
    for(let i=0;i<str.length;i++){

        if(str[i]=== ' '){

            for(let j=word.length-1;j>=0;j--){
                result += word[j]
            }
            
            result += ' ';
            word = "";
        }else{
            word += str[i];
        }
    }


    for(let j=word.length-1;j>=0;j--){
        result += word[j]
    }


    return result
}
let str = 'hello world';
console.log(reverse(str))