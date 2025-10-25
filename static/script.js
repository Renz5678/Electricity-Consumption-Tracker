const kwh = 13.0851;
let globalWatt;
let globalType;
let globalHours;

//dynamically insert choices to the device conversion option
let devices = [
  { name: "TV", wattage: 75 },
  { name: "Aircon", wattage: 1000 },
  { name: "Cellphone", wattage: 10 },
  { name: "Electric Fan", wattage: 70 },
  { name: "Refrigerator", wattage: 200 },
  { name: "Washing Machine", wattage: 500 },
  { name: "Rice Cooker", wattage: 600 },
  { name: "Water Heater", wattage: 1500 },
  { name: "Laptop", wattage: 50 }
];

const selection = document.getElementById("selection");
devices.forEach((device, index) => {
    selection.innerHTML += `<option value="${device.name}">${device.name} (${device.wattage} Watts)</option>`
});

const types = document.getElementById("device-type");
devices.forEach((device, index) => {
    types.innerHTML += `<option value="${device.name}">${device.name} (${device.wattage} Watts)</option>`
});

//hide / show add to record depending on if there is content on the result box (device)
const deviceResults = document.getElementById("device-results");
const deviceAddBtn = document.getElementById("device-addBtn");
if (!deviceResults.textContent.trim()) {
    deviceResults.textContent = "Results will show here";
    deviceResults.style.fontSize = "1.5rem";
    deviceResults.style.opacity = "0.2";
    deviceAddBtn.style.visibility = "hidden";
}

//for direct
const directResults = document.getElementById("direct-results");
if (!directResults.textContent.trim()) {
    directResults.textContent = "Results will show here";
    directResults.style.fontSize = "1.5rem";
    directResults.style.opacity = "0.2";
}

function directCompute() {
    let wattage = document.getElementById("wattage").value;

    if (wattage.trim() === "") {
        alert("Please enter a value!");
        return;
    }

    let watt = parseInt(wattage);

    let hours = document.getElementById("direct-hours").value;

    if (hours.trim() === "") {
        alert("Please enter a value!");
        return;
    }

    let usage = parseInt(hours);

    if (isNaN(watt) || isNaN(usage)) {
        alert("Please enter a valid value!");
        return;
    }
    let consumption = (watt * hours) / 1000
    let cost = consumption * kwh;

    globalWatt = watt;
    globalHours = hours;

    directResults.innerText = `Php ${cost.toFixed(2)}`;
    directResults.style.opacity = 1;
    directAddBtn.style.visibility = "visible";
}

function deviceCompute() {
    let device = document.getElementById("selection").value.trim();
    let deviceWattage = devices.find(d => d.name === device);
    
    let hours = document.getElementById("device-hours").value;
    let usage = parseInt(hours);    

    if (usage >= 24) {
        alert("SHould not exceed 24 hours!");
        return;
    }
    let consumption = (deviceWattage.wattage * hours) / 1000
    let cost = consumption * kwh;

    globalWatt = deviceWattage.wattage;
    globalHours = hours;
    globalType = deviceWattage.name

    deviceResults.innerText = `Php ${cost.toFixed(2)}`;
    deviceResults.style.opacity = 1;
    deviceAddBtn.style.visibility = "visible";
}

const buttonContainer = document.getElementById("button-container");

const directToggle = document.getElementById("real-time");
function showDirectConversion() {
    directToggle.classList.toggle("hide");
    buttonContainer.classList.toggle("hide");
}

const deviceToggle = document.getElementById("device-container");
function showDeviceConversion() {
    deviceToggle.classList.toggle("hide");
    buttonContainer.classList.toggle("hide");
}

const backBtn = document.getElementById("direct-back");
const backBtn2 = document.getElementById("device-back");

backBtn.addEventListener("click", () => {
    directToggle.classList.toggle("hide");
    buttonContainer.classList.toggle("hide");
});

backBtn2.addEventListener("click", () => {
    deviceToggle.classList.toggle("hide");
    buttonContainer.classList.toggle("hide");
});

function showAddDeviceForm() {
    document.getElementById("add-modal").classList.toggle("hide");

    const type = document.getElementById("device-type");
    const hours = document.getElementById("hoursUsed");
    const watt = document.getElementById("deviceWatt");

    type.value = globalType;
    hours.value = globalHours;
    watt.value = globalWatt;
}

document.getElementById("close-form").addEventListener("click", () => {
    document.getElementById("add-modal").classList.toggle("hide");
})

async function addToDB() {
    let deviceName = document.getElementById("device-name").value;
    let deviceType = document.getElementById("device-type").value;
    let hours = parseFloat(document.getElementById("hoursUsed").value);
    let wattage = parseFloat(document.getElementById("deviceWatt").value);

    if (deviceName === "" || deviceType === "" || wattage === "" || hours === "" || isNaN(wattage) || isNaN(hours)) {
        alert("Enter valid values!");
        location.reload();
        return;
    }

    const device = {
        deviceName: deviceName,
        deviceType: deviceType,
        wattage: wattage,
        hours: hours
    }

    const response = await fetch ("http://localhost:5000/add_device", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(device)
    });

    const result = await response.json();
    alert("Device added!");
    location.reload();
}