class Tuote {
    constructor(nimi, hinta) {
        this.nimi = nimi;
        this.hinta = hinta;
    }
}

updateProductList();

function updateProductList() {

    // alustaa tuotelistan muistiin taulukkona
    const productList = [];

    // tekee GET-metodin API-pyynnön
    fetch("api.php", {
        method: "GET",
    })
    // API palauttaa aina JSON-tyyppisen datan (määritelty api.php:ssa)
    .then(response => response.json())
    .then(data => {
        // käy läpi vastauksena saadun tuotelistan JSON taulukkomuodossa
        data.forEach(tuotteet => {
            
            // luo uuden tuote-olion ja lisää sen samantien tuotelistalle
            productList.push(new Tuote(tuote.nimi,tuote.hinta));

            // alustaa lopullisen HTML-taulukkorivityksen tuoteolion
            // printDetails-funktiota käyttäen
            let tuotteet = "";
            for (let i = 0; i < productList.length; i++) {
                tuotteet += productList[i].printDetails();
            }

            // syöttää taulukkorivityksen HTML-dokumenttiin oikeaan paikkaan
            document.getElementById("productList").innerHTML = tuotteet;
        });
    });
}

function tallennaTuote() {
    const nimi = document.getElementById("nimi").value;
    const hinta = document.getElementById("hinta").value;

    const tuote = new Tuote(nimi, hinta);
    
    fetch("api.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(tuote)
    })
.then(response => response.json())

.then(data => {
    if (data.success) {
        document.getElementById("viesti").textContent = "OK";
    } else {
        document.getElementById("viesti").textContent = "Virhe";
    }
});
}
