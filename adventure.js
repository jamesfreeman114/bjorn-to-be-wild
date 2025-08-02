const { trails } = require("./data.js")
const { rivers } = require("./data.js")
const {
    totalTrailMiles, longTrail, shortestTrail,
    totalRiverKilometers, longRiver, shortestRiver, getCheapTrails, 
    getExpensiveTrails, getCheapRivers, getExpensiveRivers,
    createTrailDescription, createRiverDescription
} = require("./functions.js")




console.log(`
    
    B J Ö R N ' S   W I L D N E R N E S S   A D V E N T U R E S
    ***********************************************************

                                                        ###
        ______                                         #o###
       /     /\     (              ______            #####o###
      /     /  \     )            /     /\          #o#\#|#/###
     /_____/----\_    (          /     /  \          ###\|/#o#
    '     '          ).         /_____/----\_         # }|{  #
   _ ___          O (:') o      '  '     '   '          }|{
  (@))_))        O ~/~~\~ o                             }|{
                  o     O                          ____/   \____
                     O
`)


console.log('***************************************************')
console.log('*****              T R A I L S                *****')
console.log('***************************************************')
const trailTotal = totalTrailMiles(trails)
console.log(`We service ${trailTotal} kilometers of wilderness trails across the US`)

const shortTrail = shortestTrail(trails)
console.log(`The shortest trail is ${shortTrail} kilometers`)

const longest = longTrail(trails)
console.log(`The longest trail is ${longest} kilometers`)

const cheapTrails = getCheapTrails(trails)
console.log(`The least expensive trail tours are: ${cheapTrails}.`)

const expensiveTrails = getExpensiveTrails(trails)
console.log(`The most expensive trail tours are: ${expensiveTrails}.`)


console.log('\nTRAIL DETAILS:\n---------------------------------')
const trailDetails = createTrailDescription(trails)
console.log(trailDetails)

console.log('***************************************************')
console.log('*****              R I V E R S                *****')
console.log('***************************************************')

const riverTotal = totalRiverKilometers(rivers)
console.log(`We offer expert guidance on ${riverTotal} kilometers of scenic rivers across the US`)

const shortRiver = shortestRiver(rivers)
console.log(`The shortest river is ${shortRiver} kilometers`)

const longestRiver = longRiver(rivers)
console.log(`The longest river is ${longestRiver} kilometers`)

const cheapRivers = getCheapRivers(rivers)
console.log(`The least expensive river tours are: ${cheapRivers}.`)

const expensiveRivers = getExpensiveRivers(rivers)
console.log(`The most expensive river tours are: ${expensiveRivers}.`)


console.log('\nRIVER DETAILS:\n---------------------------------')
const riverDetails = createRiverDescription(rivers)
console.log(riverDetails)




