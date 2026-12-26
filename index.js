let level = 1

let storage = []


let body =   document.querySelector("body")

let header = document.querySelector("h1")

let btn =    document.querySelectorAll(".box");



let wrongSound =  new Audio("./sounds/wrong.mp3")


for (let i = 0; i < 4; i++) {
  btn[i].style.opacity = "0.5"
}

function selector() {
  let randomBox = btn[Math.floor(Math.random(4) * 4)];

  return randomBox
}

function animation(selection) {


  let i = selection.length - 1
  selection[i].style.opacity = "1"
  setTimeout(function() { selection[i].style.opacity = "0.5" }, 1000);
}







function btnMecahince(selector) {

  let s = [];
  console.log(s.length)
  let numOfPressed = 0

  for (let i = 0; i < 4; i++) {
    btn[i].style.opacity = "0.5"
    btn[i].addEventListener("click", btnBe)
  }

  function btnBe() {
    holder = this
    s.push(holder)
    checker(numOfPressed, holder)

  }


  function checker(index, holder) {

    if (s[index] === selector[index]) {
      switch (s[index]) {
        

        case btn[0]:
          const greenSound = new Audio("./sounds/green.mp3");
          greenSound.play();
          break;
           
        case btn[1]:
          const redSound = new Audio("./sounds/red.mp3");
          redSound.play();
          break;
          
        case btn[2]:
          const yellowSound = new Audio("./sounds/yellow.mp3");
          yellowSound.play();
          break;

        case btn[3]:
          const blueSound = new Audio("./sounds/blue.mp3");
          blueSound.play();
          break;      
          
      }
      holder.style.opacity = "1";
      setTimeout(function() { holder.style.opacity = "0.5" }, 250)
      console.log("true");
      numOfPressed += 1;

      setTimeout(function() {
        if (s.length === selector.length) {

          for (let k = 0; k < 4; k++) {
            btn[k].removeEventListener("click", btnBe)
          }

          numOfPressed = 0;
          s = []
          level += 1
          root()

        }
      }, 0)
    }


    if (s[index] !== selector[index]) {
      for (let k = 0; k < 4; k++) {
        btn[k].removeEventListener("click", btnBe)
      }
      wrongSound.play();
      s = []
      storage = []
      numOfPressed = 0
      console.log("false")
      document.querySelector("h1").innerHTML = "game over press any key to restart";
      body.style.backgroundColor = "red";
      setTimeout(function() { body.style.backgroundColor = "darkblue" }, 200)
      level = 1
      start()
    }

  }

}



function root() {
  document.querySelector("html").removeEventListener("keypress", root);
  document.querySelector("button").style.visibility = "hidden"
  header.innerHTML = "level " + level
  storage.push(selector());


  setTimeout(function() { animation(storage) }, 500);
  setTimeout(function() { btnMecahince(storage) }, 1000)

}

function start() {
  document.querySelector("button").style.visibility = "visible"
  document.querySelector("html").addEventListener("keypress", root)
};

start()
