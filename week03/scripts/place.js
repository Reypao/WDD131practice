const currentYear = new Date().getFullYear();

document.getElementById("currentyear").textContent = currentYear;

document.getElementById("lastModified").textContent =
    
`Last Modification: ${document.lastModified}`;

function calculateWindChill(temperature, windSpeed) {
  const windFactor = windSpeed ** 0.16;

  return (
    35.74 +
    0.6215 * temperature -
    35.75 * windFactor +
    0.4275 * temperature * windFactor
  );
}

const temperature = parseFloat(document.querySelector("#temperature").textContent);
const windSpeed = parseFloat(document.querySelector("#windSpeed").textContent);
const windChillOutput = document.querySelector("#windChill");

if (temperature <= 50 && windSpeed > 3) {
  const windChill = calculateWindChill(temperature, windSpeed);
  windChillOutput.textContent = `${windChill.toFixed(1)} °F`;
} else {
  windChillOutput.textContent = "N/A";
}