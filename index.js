let text = "Проверь свою эрудицию!"
let i = 0;
let speed = 100;
const button = document.querySelector(".btn");
const par = document.querySelector("#showPoints");
button.addEventListener("click", showResult);
function type() {
    if (i < text.length) {
        document.querySelector("#typeHeader").textContent += text.charAt(i);
        i ++;
        setTimeout(type, speed);

    }
}
function showResult(e) {
    e.preventDefault();
    let points = 0;
    if (document.querySelector("#answerOne").checked) {
        points ++;
    }
    if (document.querySelector("#answerTwo").checked) {
        points ++;
    }
    if (document.querySelector("#answerThree").checked) {
        points ++;
    }
    if (document.querySelector("#answerFour").checked) {
        points ++;
    }
    if (document.querySelector("#answerFive").checked) {
        points ++;
    }
    par.textContent = "Выши баллы: " + points + "."

}
type();

