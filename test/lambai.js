let n = parseInt(prompt("Nhập số nguyên n"));

if (n % 2 === 0) {
    console.log("n là số chẵn");
} else {
    console.log("n là số lẻ");
}

if (n > 0) {
    console.log("n là số dương");
} else if (n < 0) {
    console.log("n là số âm");
} else {
    console.log("n bằng 0");
}