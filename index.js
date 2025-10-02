const mixedArray = ["PIZZA", 10, true, 25, false, "Wings"]

let lowerCaseWords = async (items) => {
    return items.filter(item => typeof item === "string").map(item => item.toLowerCase())
}

lowerCaseWords(mixedArray).then(console.log)



