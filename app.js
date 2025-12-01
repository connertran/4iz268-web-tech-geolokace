const geolocation = navigator.geolocation;

const vseZiskovCordinates = {
    latitude : 50.08439002526728,
    longitude : 14.441161954771697,
};

const vseJMCordinates = {
    latitude : 50.02053017950608,
    longitude : 14.49239143781669,
}

const myCurrentLocation = {
    latitude : 0,
    longitude : 0,
};

const calculateDistance = (schoolLatitude, schoolLongitude, myCurrentLatitude, myCurrentLongitude)=>{
    // použivám Turf.js k výpočtu vzdálenosti v kilometrech
    // instalice CDN je v index.html
    const distance = turf.distance(
        turf.point([schoolLongitude, schoolLatitude]), 
        turf.point([myCurrentLongitude, myCurrentLatitude]), 
        { units: 'kilometers' }
    );
    return distance.toFixed(2);
}

const alertMessage = "Musíte nejprve povolit geolokaci, abyste mohli změřit vzdálenost od VŠE.";

document.getElementById('buttonJM').addEventListener('click', (e)=>{
    e.preventDefault();
    alert(alertMessage);
    geolocation.getCurrentPosition((position) => {
        myCurrentLocation.latitude = position.coords.latitude;
        myCurrentLocation.longitude = position.coords.longitude;
        const distance = calculateDistance(vseJMCordinates.latitude, vseJMCordinates.longitude, myCurrentLocation.latitude, myCurrentLocation.longitude);
        document.getElementById('userLocationJM').value = distance + ' km';
        console.log(distance);
    });
});

document.getElementById('buttonZizkov').addEventListener('click', (e)=>{
    e.preventDefault();
    alert(alertMessage);
    geolocation.getCurrentPosition((position) => {
        myCurrentLocation.latitude = position.coords.latitude;
        myCurrentLocation.longitude = position.coords.longitude;
        const distance = calculateDistance(vseZiskovCordinates.latitude, vseZiskovCordinates.longitude, myCurrentLocation.latitude, myCurrentLocation.longitude);
        document.getElementById('userLocationZizkov').value = distance + ' km';
        console.log(distance);
    });
});