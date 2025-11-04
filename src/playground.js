// Feel free to use this space if you want!
const makeAnimal = (name, species, sound) => {
    const animal = {
        name: name,
        species: species,
        makeNoise() {
            console.log(`${this.name} the ${this.species} says ${sound}`)
        }
    }
    return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise();

// const makeAnimal = (name, species, sound) => {
//     const animal = {
//         name: name,
//         species: species,
//         makeNoise: () => {
//             console.log(`${name} the ${species} says ${sound}`)
//         }
//     }
//     return animal;
// }

// const betty = makeAnimal('betty', 'cat', 'meow');
// betty.makeNoise();