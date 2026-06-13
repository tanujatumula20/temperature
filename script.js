function convertTemperature() {

    let temp = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if (temp === "" || isNaN(temp)) {
        result.innerHTML = "Please enter a valid number!";
        return;
    }

    temp = parseFloat(temp);

    let converted = "";

    if (unit === "C") {

        let fahrenheit = (temp * 9/5) + 32;
        let kelvin = temp + 273.15;

        converted =
            `${temp} °C = ${fahrenheit.toFixed(2)} °F <br>
             ${temp} °C = ${kelvin.toFixed(2)} K`;

    }

    else if (unit === "F") {

        let celsius = (temp - 32) * 5/9;
        let kelvin = celsius + 273.15;

        converted =
            `${temp} °F = ${celsius.toFixed(2)} °C <br>
             ${temp} °F = ${kelvin.toFixed(2)} K`;

    }

    else if (unit === "K") {

        let celsius = temp - 273.15;
        let fahrenheit = (celsius * 9/5) + 32;

        converted =
            `${temp} K = ${celsius.toFixed(2)} °C <br>
             ${temp} K = ${fahrenheit.toFixed(2)} °F`;

    }

    result.innerHTML = converted;
}