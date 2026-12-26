let header = document.querySelector("h1");

let numberOfLevels = 0;

let colorSelection = {
  red: document.querySelector(".red"),
  green: document.querySelector(".green"),
  yellow: document.querySelector(".yellow"),
  blue: document.querySelector(".blue")
};

let dom = document.querySelector("html")

let box = document.querySelectorAll(".box")



function root(num) {

  header.innerHTML = "Press A Key To Start"

  let alive = true;



  dom.addEventListener("keypress", function() {

    let storage = {}
    while (alive) {


      header.innerHTML = "Level " + num;

      storage[num] = selector(colorSelection);

      alert(storage)

      animation(storage, box);

      btnAniamtion(box, storage);

      if (alive === false) {
        num += 1
      }





    } //out




  })
}


function selector(obj) {




  let items = Object.values(obj);

  let randoms = (Math.floor(Math.random(items.length) * 4));
  selection = items[randoms];
  return selection




}

function animation(cs, box) {



  for (let i = 0; i <= cs.length; i++) {

    delay = 500 * i

    setTimeout(function() { cs[i].style.opacity = "0.5" }, delay);
    setTimeout(function() { cs[i].style.opacity = "1" }, delay + 250);


    setTimeout(function() {
      if (i === cs.length) {

        for (let k = 0; i < 4; k++) {

          box[k].style.opacity = "0.5";
        }

      }
    }, delay + 0)
  }
}

function btnAniamtion(box, storage) {
  for (let i = 0; i < storage.length; i++) {
    box[i].addEventListener("click", function() {

      let holder = this

      for (let k = 0; k < i; k++) {
        s = null
      }


      setTimeout(function() { holder.style.opacity = "1" }, 150)
      setTimeout(function() { holder.style.opacity = "0.5" }, 250)

    }

    )
  }
}
/*
let b = {}
function test() {
  s = "test boo"
  return s
}
b[numberOfLevels] = test()

console.log(b[1]);

*/
let soo = {
  0: box[3],
  1: box[2],
  2: box[1],
  3: box[3],
  4: box[0]
};

let st = null
for (let k = 0; k < Object.keys(soo).length; k++) {
  (function (index) {
  for (let i = 0; i < 4; i++) {
    (function (go) {
    box[go].addEventListener("click", function() {
      st  = this
      console.log(st)
    })
    
  })(i)}
  console.log(st === Object.values(soo)[index])
})(k)}
