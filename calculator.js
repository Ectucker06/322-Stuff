// The start of my makeshift calculator, an array
let results = [];

document.write("<h2>Calculation Results</h2>");
document.write("<table border='1'>");
document.write("<tr><th>Number 1</th><th>Operator</th><th>Number 2</th><th>Result</th></tr>");

while (true) {

    let x = prompt("Enter first number:");
    if (x === null) break;

    let op = prompt("Enter operator (+, -, *, /, %):");
    if (op === null) break;

    let y = prompt("Enter second number:");
    if (y === null) break;

    //Trying to break the loop

    let num1 = parseFloat(x);
    let num2 = parseFloat(y);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        result = "wrong input number";
    } else {
        switch (op) {
            case "+": result = num1 + num2; break;
            case "-": result = num1 - num2; break;
            case "*": result = num1 * num2; break;
            case "/": result = num2 === 0 ? "division by zero" : num1 / num2; break;
            case "%": result = num1 % num2; break;
            default: result = "computation error";
        }
        if (typeof result === "number") {
            results.push(result);
        }
    }

    document.write("<tr>");
    document.write("<td>" + x + "</td>");
    document.write("<td>" + op + "</td>");
    document.write("<td>" + y + "</td>");
    document.write("<td>" + result + "</td>");
    document.write("</tr>");
}

document.write("</table>");


//table junk

if (results.length > 0) {

    let min = Math.min(...results);
    let max = Math.max(...results);
    let total = results.reduce((a, b) => a + b, 0);
    let avg = total / results.length;

    document.write("<h2>Summary</h2>");
    document.write("<table border='1'>");
    document.write("<tr><th>Minimum</th><th>Maximum</th><th>Average</th><th>Total</th></tr>");
    document.write("<tr>");
    document.write("<td>" + min + "</td>");
    document.write("<td>" + max + "</td>");
    document.write("<td>" + avg + "</td>");
    document.write("<td>" + total + "</td>");
    document.write("</tr>");
    document.write("</table>");
}
else {
    document.write("<p>No valid calculations were entered.</p>");
}
