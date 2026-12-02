var przyciskUczestnik = document.getElementById("przyciskUczestnik");
przyciskUczestnik.style.backgroundColor = "DodgerBlue";
var przyciskRezerwacja = document.getElementById("przyciskRezerwacja");

function uczestnik(){
    przyciskUczestnik.style.backgroundColor = "DodgerBlue";
    przyciskRezerwacja.style.backgroundColor = "SkyBlue";
    document.getElementById("liczba").disabled = true;
    document.getElementById("miejsce").disabled = true;
    document.getElementById("sniadania").disabled = true;
    document.getElementById("obiado").disabled = true;
    document.getElementById("inclusive").disabled = true;
    document.getElementById("imie").disabled = false;
    document.getElementById("nazwisko").disabled = false;
}
function rezerwacja(){
    przyciskUczestnik.style.backgroundColor = "SkyBlue";
    przyciskRezerwacja.style.backgroundColor = "DodgerBlue";
    document.getElementById("liczba").disabled = false;
    document.getElementById("miejsce").disabled = false;
    document.getElementById("sniadania").disabled = false;
    document.getElementById("obiado").disabled = false;
    document.getElementById("inclusive").disabled = false;
    document.getElementById("imie").disabled = true;
    document.getElementById("nazwisko").disabled = true;
}

function lewo(){
obraz = document.getElementById("zmianaObraz");
miejsce = document.getElementById("zmianaMiejsce");
    if(obraz.getAttribute("src") == "1.jpg"){
        obraz.setAttribute("src", "3.jpg");
        miejsce.innerHTML = "Londyn"
    } else if(obraz.getAttribute("src") == "2.jpg"){
        obraz.setAttribute("src", "1.jpg");
        miejsce.innerHTML = "Barcelona"
    } else if(obraz.getAttribute("src") == "3.jpg"){
        obraz.setAttribute("src", "2.jpg");
        miejsce.innerHTML = "Rzym"
    }
}


function prawo(){
obraz = document.getElementById("zmianaObraz");
miejsce = document.getElementById("zmianaMiejsce");
    if(obraz.getAttribute("src") == "1.jpg"){
        obraz.setAttribute("src", "2.jpg");
        miejsce.innerHTML = "Rzym";
    } else if(obraz.getAttribute("src") == "2.jpg"){
        obraz.setAttribute("src", "3.jpg");
        miejsce.innerHTML = "Londyn"
    } else if(obraz.getAttribute("src") == "3.jpg"){
        obraz.setAttribute("src", "1.jpg");
        miejsce.innerHTML = "Barcelona";
    }
}