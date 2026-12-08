// Q-1

let a = document.getElementsByClassName("change")
console.log(a[0])

let b = document.getElementById("para")

a[0].addEventListener("click", function () {
    b.innerHTML = "abcdef"
})

// Q-2

let c = document.getElementById("head")

a[1].addEventListener("click", function () {
    c.style.color = "pink"
    c.style.fontSize = "large"
    c.style.backgroundColor = "blue"
})

// Q-3

let d = document.getElementById("toggle")

a[2].addEventListener("click", function () {
    d.innerHTML = "changed"
    d.style.backgroundColor = "pink"

})

// Q-4

let input1 = document.getElementById("live")
let display = document.getElementById("livecount")

input1.addEventListener("input", () => {
    let count = input1.value.length;
    display.innerHTML = count

    if (count > 40) {
        display.style.color = "red"
    } else {
        display.style.color = "black"
    }
})

// Q-5

// Q-6
let color = document.getElementById("colour")

colour.addEventListener("keydown", function (event) {
    if (event.key == "f") {
        let r = Math.floor(Math.random() * 256)
        let g = Math.floor(Math.random() * 256)
        let b = Math.floor(Math.random() * 256)
        document.body.style.backgroundColor = `rgb(${r},${g},${b})`
    }
})

// Q-7

let counter = document.getElementById("counter")
let cnt = document.getElementsByClassName("cnt")
console.log(cnt[0])

let point = 0

cnt[0].addEventListener("click", function () {
    point++;
    counter.innerHTML = point;
    if (point > 0) {
        counter.style.backgroundColor = "green";
    } else if (point < 0) {
        counter.style.backgroundColor = "red";
    } else {
        counter.style.backgroundColor = "transparent";
    }
})

cnt[1].addEventListener("click", function () {
    point--;
    counter.innerHTML = point;
    if (point > 0) {
        counter.style.backgroundColor = "green";
    } else if (point < 0) {
        counter.style.backgroundColor = "red";
    } else {
        counter.style.backgroundColor = "transparent";
    }
})

cnt[2].addEventListener("click", function () {
    point = 0
    counter.innerHTML = point;
    if (point > 0) {
        counter.style.backgroundColor = "green";
    } else if (point < 0) {
        counter.style.backgroundColor = "red";
    } else {
        counter.style.backgroundColor = "transparent";
    }
})

// Q-8

let light=document.getElementById("dark")

light.addEventListener("click",function(){
    document.body.style.backgroundColor="black"
    if (document.body.style.backgroundColor="black"){
        document.body.style.backgroundColor="white"

    }


})