function selectThemeRide() {
    console.log("Welcome to Flatironland!");
    const rideDescription = {};
    rideDescription.name = prompt("what is your preferred type of ride?");
    rideDescription.duration = prompt("How long will your ride take?");
    rideDescription.speed = prompt("What is your speed preference?");
    rideDescription.capacity = prompt("How many riders per trip?");
    function displayRideDetails() {
        console.log(`Bravo! you've successfully selected ${rideDescription.name} scheduled to last for ${rideDescription.duration}, your speed preference of ${rideDescription.speed} is highly considered, and the number of riders for this trip is ${rideDescription.capacity}. We are looking forward to serving you.`)
    }
    displayRideDetails();
}
selectThemeRide(); 