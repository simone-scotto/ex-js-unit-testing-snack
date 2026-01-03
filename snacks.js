function getInitials (fullName) {
    const [ firsName, secondName ] = fullName.split(" ")
    return `${firsName.charAt(0).toUpperCase()}.${secondName.charAt(0).toUpperCase()}.`
    
}


function createSlug (string){
    if (!string) {
        throw new Error("Stringa non valida"); 

    }
    
    return string.replace(/\s+/g, '-').toLowerCase()
}

function average (numeri) {
    
    const sum = numeri.reduce((acc, n) => acc + n, 0);
    return sum / numeri.length

}

/* function createSlugSecond (string){
    if (!string) {
        throw new Error("Stringa non valida"); 

    }
    return string.replace(/\s+/g, '-').toLowerCase()
} */

function isPalindrome(string) {
    const reversedString = [...string].reverse().join("");
  
  return  string === reversedString
}

function findPostById (arr, id) {
    if (isNaN(id)) {
        throw new Error ("L'id deve essere di tipo numerico")
    }
    arr.forEach(a => {
        if (
            a.id === undefined ||
            a.title === undefined ||
            a.slug === undefined
        )
        {
        throw new Error ("L'array non è nel firmato giusto")
        }
    })
    return arr.find(a => a.id === id ) || null
}

module.exports = {
    getInitials,
    createSlug,
    average,
    isPalindrome,
    findPostById
}

