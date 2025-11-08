const openVav = document.querySelector("header .fa-bars ");
const closeNav  = document.querySelector('.nav-links .fa-x');
const naVs  = document.querySelector('.nav-links ');
const secOne = document.querySelector('.container .section-1');
 

openVav.addEventListener("click", () => {
    naVs.classList.toggle("oppenNav");
    secOne.classList.toggle('mar2');
    });

    closeNav.addEventListener("click", () => {
        naVs.classList.remove("oppenNav");

        secOne.classList.remove('mar2');
        });

        document.addEventListener('click', function(event) {
            if(naVs.classList.contains("oppenNav") && !event.target.isEqualNode(closeNav) && !event.target.isEqualNode(closeNav) && !openVav.contains(event.target)) {
                naVs.classList.remove("oppenNav")
                secOne.classList.remove('mar2');
            }
          });

       