const waterquality={
    "Visakhapatnam": 250,
    "Guntur": 200,
    "Nellore": 300,
    "Tirupati": 400,
    "Kurnool": 450,
    "Anantapur": 500,
    "Kadapa": 600,
    "Srikakulam": 320,
    "Prakasam": 270,
    "East Godavari": 350,
    "West Godavari": 330
};
function CheckWaterQuality(){
    let district=document.getElementById("district").value;
    let tds=document.getElementById("tds").value || waterquality[district];
    if(!district){
        alert("Please select a district.");
        return;
    }
    if(!tds){
        alert("Please enter tds value.");
        return ;
    }
    tds=parseInt(tds)
    let quality="";
    let purifier="";
    let use="";
    let qualityClass="";
    if (tds<=50){
        quality="Excellent - No purification Needed";
        purifier="Natural water , Safe to drink";
        use="No purifier needed as water is already clean";
        qualityClass="Excellent"; 
    }
    else if (tds > 50 && tds <= 150) {
        quality = "Good - Minor impurities present";
        purifier = "UV Purifier recommended";
        use = "UV purifiers help remove bacteria and viruses , ensuring safe drinking water.";
        qualityClass = "good";
    } 
    else if (tds > 150 && tds <= 300) {
        quality = "Moderate - Some impurities present";
        purifier = "UV + UF Purifier recommended";
        use = "UV kills bacteria , while UF removes suspended solids and impurities.";
        qualityClass = "moderate";
    } 
    else if (tds > 300 && tds <= 500) {
        quality = "Poor - High impurity levels";
        purifier = "RO + UV Purifier recommended";
        use = "RO removes dissolved solids and heavy metals , while UV kills harmful microorganisms.";
        qualityClass = "poor";
    } 
    else {
        quality = "Very Poor - Unsafe for drinking";
        purifier = "RO + UV + UF Purifier strongly recommended";
        use = "RO removes heavy metals and dissolved impurities , UV kills germs , and UF provides additional filtration.";
        qualityClass = "very-poor";
    }
    document.getElementById("quality").innerHTML="Water Quality : "+quality;
    document.getElementById("purifier").innerHTML="Suggested Purifier : "+purifier;
    document.getElementById("use").innerHTML="Use of Purifier : "+use;

    document.getElementById("quality").className = "result " + qualityClass;
    document.querySelector(".result-container").style.display = "flex";
}