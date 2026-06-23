let n = Number(prompt("Bir ədəd daxil edin:"));

let faktorial = 1;

for (let i = 1; i <= n; i++) {
    faktorial *= i;
}

console.log(n + "! = " + faktorial);