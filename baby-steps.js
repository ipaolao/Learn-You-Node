// baby steps #2
// Goal: add up all the numbers given as command line arguments and print the total


let total = 0;

// This loop adds up the numbers typed after the script name, starts at index 2
for (let i = 2; i < process.argv.length; i++) {
    total += Number(process.argv[i]);
}
console.log(total);

// Ex. Run it with node baby-steps.js and some numbers as node baby-steps.js 1 2 3  