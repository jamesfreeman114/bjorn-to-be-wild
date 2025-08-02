const { trails } = require("./data.js")
const { rivers } = require("./data.js")

// Get the sum of all trail miles
const totalTrailMiles = (trails) => {
    let total = 0
    for (const trail of trails) {
        total += trail.length
    }

    return Math.round(total * 100 / 100)
}

// Get the shortest of all trails
const shortestTrail = (trailArray) => {
    let shortest = Infinity
    for (const trail of trailArray) {
        if (trail.length < shortest) {
            shortest = trail.length
        }
    }

    return shortest
}

// Get the longest of all trails
const longTrail = (allTrails) => {
    let longest = 0
    for (const trail of allTrails) {
        if (trail.length > longest) {
            longest = trail.length
        }
    }

    return longest
}


// Get the sum of all river kilometers
const totalRiverKilometers = (rivers) => {
    let total = 0
    for (const river of rivers) {
        total += river.length
    }

    return total
}

// // Get the shortest of all rivers
const shortestRiver = (riverArray) => {
    let shortest = Infinity
    for (const river of riverArray) {
        if (river.length < shortest) {
            shortest = river.length
        }
    }

    return shortest
}

// // Get the longest of all rivers
const longRiver = (allRivers) => {
    let longest = 0
    for (const river of allRivers) {
        if (river.length > longest) {
            longest = river.length
        }
    }

    return longest
}

const createTrailDescription = () => {
const trailString = []
for (const trail of trails) {
    trailString.push (`${trail.trailName} starts at [${trail.latitude}, ${trail.longitude}] and is ${trail.length} kilometers long.The highlighted plant for the trip is ${trail.plantHighlight}.\n`)
}
return trailString.join('')
}


const getCheapTrails = () => {
const cheapTrailArray = []
for (const trail of trails) {
    if (trail.price.length === 1) {
        cheapTrailArray.push(trail.trailName)
    }
}
return cheapTrailArray.join(', ')
}



const getExpensiveTrails = () => {
const expensiveTrailArray = []
for (const trail of trails) {
    if (trail.price.length >= 4) {
        expensiveTrailArray.push(trail.trailName)
    }
}
return expensiveTrailArray.join(', ')
}




const getCheapRivers = () => {
const cheapRiverArray = []
for (const river of rivers) {
    if (river.price.length === 1) {
        cheapRiverArray.push(river.river)
}
}
return cheapRiverArray.join(', ')
}


const getExpensiveRivers = () => {
const expensiveRiverArray = []
for (const river of rivers) {
    if (river.price.length >= 4) {
        expensiveRiverArray.push(river.river)
    }
}
return expensiveRiverArray.join(', ')
}

const createRiverDescription = () => {
const riverString = []
for (const river of rivers) {
    riverString.push (`${river.river} starts at [${river.latitude}, ${river.longitude}] and is ${river.length} kilometers long.The unique fish for the trip is ${river.uniqueFish}.\n`)
}
return riverString.join('')
}





module.exports = {
    totalTrailMiles, longTrail, shortestTrail,
    totalRiverKilometers, longRiver, shortestRiver,
    getCheapTrails, getExpensiveTrails, getCheapRivers,
    getExpensiveRivers, createTrailDescription, createRiverDescription
}





