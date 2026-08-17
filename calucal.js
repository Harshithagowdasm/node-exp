const readline = require('readline');

// Create an interface to read data from the command line
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to perform the calculation
function calculate(num1, num2, operator) {
  switch (operator) {
    case '+': return num1 + num2;
    case '-': return num1 - num2;
    case '*': return num1 * num2;
    case '/': 
      if (num2 === 0) return 'Error: Division by zero';
      return num1 / num2;
    default: return 'Error: Invalid operator';
  }
}

// Function to start the interactive prompts
function startCalculator() {
  rl.question('Enter first number: ', (input1) => {
    const num1 = parseFloat(input1);
    
    if (isNaN(num1)) {
      console.log('Please enter a valid number.');
      return rl.close();
    }

    rl.question('Enter operator (+, -, *, /): ', (operator) => {
      
      rl.question('Enter second number: ', (input2) => {
        const num2 = parseFloat(input2);

        if (isNaN(num2)) {
          console.log('Please enter a valid number.');
          return rl.close();
        }

        // Display the outcome
        const result = calculate(num1, num2, operator);
        console.log(`Result: ${num1} ${operator} ${num2} = ${result}`);
        
        rl.close();
      });
    });
  });
}

// Run the script
console.log('--- Node.js Terminal Calculator ---');
startCalculator();
