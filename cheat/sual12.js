let arr = [1, 20, 3, 4, 15];
let enBoyuk = arr[0];
for (let i = 1; i < arr.length; i++) {
    
    if (arr[i] > enBoyuk) {
        enBoyuk = arr[i]; 
    }
}
console.log("Ən böyük ədəd:", enBoyuk);
