const { getInitials, createSlug, average, isPalindrome, findPostById } = require("./snacks")


describe("Manipolazione stringhe", () => {
    //Snack 1
    test("La funzione getInitials restituisce le iniziali di un nome completo.", () => {
    expect(getInitials('Mario Rossi')).toBe('M.R.');
    })

    
    //Snack 5
    test("La funzione isPalindrome verifica se una stringa è un palindromo.", () => {
    expect(isPalindrome("radar")).toBe(true);
    })

})


describe("Operazioni array", () => {
    //Snack 3
    test("La funzione average calcola la media aritmetica di un array di numeri.", () => {
    expect(average([3, 4, 8])).toBe(5);
    })
    //Snack 7
    test("La funzione findPostById restituisce il post corretto dato l’array di post e l’id", () => {
    expect(findPostById(posts, 3)).toEqual({
    id: 3,
    title: "Guida ai Custom Hooks",
    slug: "guida-ai-custom-hooks"
    });
    expect(findPostById(posts, 6)).toBe(null) 
    expect(() => findPostById([22, 2], 2)).toThrow("L'array non è nel firmato giusto") 
    })

})

describe("Generazione slug", () => {
    //Snack 2
     test("La funzione createSlug restituisce una stringa in lowercase.", () => {
    expect(createSlug("FrontEndWebDeveloper")).toBe("frontendwebdeveloper");
    })

    //Snack 4
    test("La funzione createSlug sostituisce gli spazi con -.", () => {
    expect(createSlug("Questo e un test")).toBe("questo-e-un-test");
    })

    //snak 6
    test("La funzione createSlug lancia un errore se il titolo è vuoto o non valido.", () => {
    expect(() => createSlug ("")).toThrow("Stringa non valida");
    expect(() => createSlug (null)).toThrow("Stringa non valida");
    })

})


const posts = [
  {
    id: 1,
    title: "Introduzione a JavaScript",
    slug: "introduzione-a-javascript"
  },
  {
    id: 2,
    title: "Come funziona React",
    slug: "come-funziona-react"
  },
  {
    id: 3,
    title: "Guida ai Custom Hooks",
    slug: "guida-ai-custom-hooks"
  },
  {
    id: 4,
    title: "State Management avanzato",
    slug: "state-management-avanzato"
  },
  {
    id: 5,
    title: "Creare componenti riutilizzabili",
    slug: "creare-componenti-riutilizzabili"
  }
];



