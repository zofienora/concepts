var num1 = 2;
var num2 = 3;

function sum() {
    return num1 + num2;
}

console.log(sum());



/* 

Usually, when you want to use an outside variable inside a function, you pass it as a parameter. 
For example, consider a function called sum:

function sum(num1, num2)
Here, two numbers are taken as parameters. To add these numbers and return the result:

return num1 + num2;
To see the output:

console.log(sum(2, 3));
The output will be 5. Simple, right? 

--
But in JavaScript, there's a way to do the same thing without passing parameters. 
Let's remove the parameters from the sum function. 
Instead, you'll define two variables in the global scope:

var num1 = 2;
var num2 = 3;

Now, when you call sum(), the output will still be 5.

The question is: “how does JavaScript do this?” 
It seems strange, right? 
Inside a function, you're using variables that don't actually belong to that function 
– they exist outside in the wider environment where the function was created. 
In simple terms, the function is using variables from its parent scope.

*/