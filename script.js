let donationBar = document.getElementById("progress_goals")
let donateButton = document.getElementById("donate1")

//donationBar.value = 60

donateButton.addEventListener("click", function () {
    if (donationBar.value < 101) {
        donationBar.value++
    }
})