// app.js

/*
===========================================
UNDERSTANDING DEPENDENCY MANAGEMENT
===========================================

Q1: What is the purpose of package.json in managing dependencies?
A: The package.json file keeps track of all external packages that our 
   project needs. It lists each dependency with its version number so 
   anyone can install the same packages by running "npm install". This 
   makes sure the application runs consistently for everyone.

Q2: Why should node_modules not be included in version control?
A: The node_modules folder can contain thousands of files and be very 
   large. Since package.json already tracks what we need, we don't need 
   to commit the actual packages to Git. Other developers can recreate 
   node_modules by running "npm install", saving space and keeping the 
   repository clean.

Q3: How does npm install work and why is it important for collaboration?
A: Running "npm install" reads the package.json file and downloads all 
   the listed dependencies into node_modules. This is important for 
   teams because everyone gets identical package versions, preventing 
   bugs that only happen on certain machines. It makes collaboration 
   much smoother.
===========================================
*/

// Import required modules
const yargs = require('yargs');
const chalk = require('chalk');

// Configure command line arguments
const argv = yargs
    .option('city', {
        describe: 'City name to get weather information',
        demandOption: true,
        type: 'string'
    })
    .help()
    .argv;

// Function to retrieve weather data for a given city
function getWeatherData(city) {
    const cityLower = city.toLowerCase().trim();
    
    const weatherData = {
        'new york': {
            temperature: 68,
            conditions: 'Cloudy',
            humidity: 70,
            windSpeed: 10
        },
        'los angeles': {
            temperature: 82,
            conditions: 'Sunny',
            humidity: 50,
            windSpeed: 7
        },
        'chicago': {
            temperature: 55,
            conditions: 'Windy',
            humidity: 75,
            windSpeed: 15
        },
        'miami': {
            temperature: 88,
            conditions: 'Clear',
            humidity: 85,
            windSpeed: 6
        }
    };
    
    return weatherData[cityLower] || {
        temperature: 0,
        conditions: 'Unknown',
        humidity: 0,
        windSpeed: 0
    };
}

// Function to display weather report
function displayWeather(city, weatherData) {
    console.log(chalk.bold.blue('\n===== WEATHER REPORT =====\n'));
    console.log(chalk.yellow.bold(`Location: ${city}`));
    console.log(chalk.green(`Temperature: ${weatherData.temperature}°F`));
    console.log(chalk.cyan(`Conditions: ${weatherData.conditions}`));
    console.log(chalk.magenta(`Humidity: ${weatherData.humidity}%`));
    console.log(chalk.red(`Wind Speed: ${weatherData.windSpeed} mph`));
    console.log(chalk.bold.blue('\n==========================\n'));
}

// Main execution
function main() {
    try {
        const city = argv.city;
        
        console.log(chalk.dim(`Retrieving weather data for ${city}...`));
        
        const weatherData = getWeatherData(city);
        
        displayWeather(city, weatherData);
    } catch (error) {
        console.error(chalk.bgRed.white(' ERROR '), chalk.red(error.message));
    }
}

main();