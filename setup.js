const modal = document.getElementById("modal");
const freeList = document.querySelector("#freePeople ul");
const shadowList = document.querySelector("#shadow ul");
const selectFree = document.getElementById("selectFree");
const selectShadow = document.getElementById("selectShadow");
let shadowArray = [];
let freeArray = [];

document.getElementById("modalClose").addEventListener("click", function() {
    modal.style.display = "none";
})

document.getElementById("selectFree").addEventListener("click", function() {
    let nextLocation = next(freeArray);
    drawLocation(nextLocation, freeList, freeArray);
    localStorage.setItem("freeArray", JSON.stringify(freeArray));
    modal.style.display = "block";
})

document.getElementById("selectShadow").addEventListener("click", function() {
    let nextLocation = next(shadowArray);
    drawLocation(nextLocation, shadowList, shadowArray);
    localStorage.setItem("shadowArray", JSON.stringify(shadowArray));
    modal.style.display = "block";
})

function drawLocation(next, list, array) {
    document.getElementById("modalLocation").textContent = next;
    highlight(list, next);
    
    for (let i=0; i < array.length; i++) {
        if (array[i].name == next) {
            array[i].removed = true;
            break;
        }
    }
}

function returnLocation(name, array) {
    for (let i=0; i < array.length; i++) {
        if (array[i].name == name) {
            array[i].removed = false;
            break;
        }
    }
}

function next(array) {
    let next;
    for (let i=0; i < array.length; i++) {
        if (!array[i].removed) {
            next = array[i].name;
            break;
        }
    }
    return next;
}

function highlight(list, name) {
    list = list.querySelectorAll("li");
    for (let i=0; i < list.length; i++) {
        if (list[i].textContent == name) {
            list[i].classList.add("removed");
        }
    }
}

document.getElementById("reset").addEventListener("click", function() {
    localStorage.clear();
    window.location.href = window.location.href;
})

// http://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex !== 0) {
    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

function createDisplay() {
    if (localStorage.getItem("shadowArray") !== null) {
        shadowArray = JSON.parse(localStorage.getItem("shadowArray"));
        shadowList.innerHTML = createList(shadowArray);
        shadowArray = shuffle(shadowArray);
    }
    else {
        shadowList.innerHTML = createList(shadowLocations); 
        shadowArray = shuffle(shadowLocations); 
    }

    if (localStorage.getItem("freeArray") !== null) {
        freeArray = JSON.parse(localStorage.getItem("freeArray"));
        freeList.innerHTML = createList(freeArray);
        freeArray = shuffle(freeArray);
    }
    else { 
        freeList.innerHTML = createList(freeLocations);
        freeArray = shuffle(freeLocations); 
    }

    let shadowLi = shadowList.querySelectorAll("li");
    shadowLi.forEach((li) => {
        li.addEventListener("click", function() {
            if (li.classList.contains("removed")) {
                returnLocation(li.textContent, shadowArray);
                this.classList.remove("removed");
            } else {
                drawLocation(li.textContent, shadowList, shadowArray); 
            }
            localStorage.setItem("shadowArray", JSON.stringify(shadowArray));
        })
    });
    let freeLi = freeList.querySelectorAll("li");
    freeLi.forEach((li) => {
        li.addEventListener("click", function() { 
            if (this.classList.contains("removed")) {
                returnLocation(li.textContent, freeArray);
                this.classList.remove("removed");
            } else {
                drawLocation(li.textContent, freeList, freeArray);
            }
            localStorage.setItem("freeArray", JSON.stringify(freeArray));
        })
    });
}

function createList(array) {
    // https://stackoverflow.com/questions/8900732/sort-objects-in-an-array-alphabetically-on-one-property-of-the-array
    array.sort(function(a, b) {
        var textA = a.name;
        var textB = b.name;
        return (textA < textB) ? -1 : (textA > textB) ? 1 : 0;
    });

    let string = "";
    array.forEach((location) => {
        string += `<li class="${location.removed ? "removed" : ''}">${location.name}</li>`;
    });

    return string;
}

// Initialize
createDisplay();