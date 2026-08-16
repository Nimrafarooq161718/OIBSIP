const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertButton = document.getElementById("convert-btn");

const errorMessage = document.getElementById("error-message");

const celsiusResult = document.getElementById("celsius-result");
const fahrenheitResult = document.getElementById("fahrenheit-result");
const kelvinResult = document.getElementById("kelvin-result");


convertButton.addEventListener("click", convertTemperature);


function convertTemperature() {

    const value = parseFloat(temperatureInput.value);
    const unit = unitSelect.value;


    // Validate empty input

    if (temperatureInput.value.trim() === "") {

        showError("Please enter a temperature value.");

        clearResults();

        return;
    }


    // Validate non-numeric input

    if (Number.isNaN(value)) {

        showError("Please enter a valid numeric temperature.");

        clearResults();

        return;
    }


    let celsius;


    // Convert input to Celsius first

    if (unit === "celsius") {

        celsius = value;

    } else if (unit === "fahrenheit") {

        celsius = (value - 32) * 5 / 9;

    } else if (unit === "kelvin") {

        celsius = value - 273.15;
    }


    // Absolute zero validation

    if (celsius < -273.15) {

        showError(
            "Invalid temperature. Values below absolute zero are not physically valid."
        );

        clearResults();

        return;
    }


    // Calculate all units

    const fahrenheit = (celsius * 9 / 5) + 32;

    const kelvin = celsius + 273.15;


    // Display results

    celsiusResult.textContent =
        `${formatNumber(celsius)} °C`;

    fahrenheitResult.textContent =
        `${formatNumber(fahrenheit)} °F`;

    kelvinResult.textContent =
        `${formatNumber(kelvin)} K`;


    clearError();
}


function formatNumber(number) {

    return number.toFixed(2);
}


function showError(message) {

    errorMessage.textContent = message;
}


function clearError() {

    errorMessage.textContent = "";
}


function clearResults() {

    celsiusResult.textContent = "--";
    fahrenheitResult.textContent = "--";
    kelvinResult.textContent = "--";
}