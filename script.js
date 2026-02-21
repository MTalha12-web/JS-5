//Convert to lowercase
function lowercase() {
    let text = document.getElementById("inputText").value;
    let lowercasename = text.toLowerCase();
    document.getElementById("output").innerHTML = lowercasename;
}

//Upper case
function uppercase(){
    let upper = document.getElementById("inputText").value;
    let uppertext = upper.toUpperCase();
    document.getElementById("output").innerHTML = uppertext;
}


//capitilize()
function capitilize() {
    let capital = document.getElementById("inputText").value;
    let capitaltext = '<span style = "text-transform: capitalize;">' + capital + '</span>';
    document.getElementById("output").innerHTML = capitaltext;
}


//BetterFormating()
function BetterFormating() {
    let text = document.getElementById("inputText").value;
    text = text.toLowerCase();
    document.getElementById('output').style.textTransform = 'capitalize';
    document.getElementById("output").innerHTML = text;
}



//Printallcities()
const clearoutput1 = () => {
    document.getElementById("output").innerHTML = ""
}


function Printallcities() {
    clearoutput1()
    let cities = ["Faisalabad", "Lahore", "Multan", "Islamabad", "Quitta", "Karachi"]
for (let i = 0; i < cities.length; i++) {
    let num = i + 1;
    document.getElementById('output').innerHTML += num + ')' + cities[i] + '<br>';
}
}



//Addyourcityname()
function Addyourcityname() {
   let city = document.getElementById("inputText").value;
if (city === "") {
    alert("Please enter your city")
    return;
}

cityfirtname = city.slice(0, 1).toUpperCase();
cityremainname = city.slice(1).toLowerCase();
fullcityname = cityfirtname + cityremainname;
let cityFound = false;
let cities = ["Faisalabad", "Lahore", "Multan", "Islamabad", "Quitta", "Karachi"]
let iscityfound = cities.includes(fullcityname)
let cityFounds = true;
if (!cityFound) {
    cities.push(fullcityname);
    let HTML = fullcityname + 'Has been successfuly add in your list';
    document.getElementById("output").innerHTML = HTML;
} else {
    let HTML = fullcityname + 'already added';
    document.getElementById('output').innerHTML = HTML;
}
}



//Checkyourcityinlist
function Checkyourcityinlist() {
            let cities = ["Lahore", "Karachi", "Islamabad", "Faisalabad"];
            let userCity = document.getElementById("inputText").value;
            let result = document.getElementById("output");

            if (cities.includes(userCity)) {
                result.innerHTML = "City is in the list";
            } else {
                result.innerHTML = "City not found";
            }
        }


       