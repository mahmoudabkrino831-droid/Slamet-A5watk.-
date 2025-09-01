const API_URL = "https://script.google.com/macros/s/AKfycbzoivmE_7-CAjvXh02ptJB4OYtwE3fICZnllfzts9gnZ3Um_epf-Tou8GJAJCv_rmF-sA/exec";

document.getElementById("attendanceForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    fetch(API_URL, { method: "POST", body: formData })
        .then(res => res.text())
        .then(data => {
            document.getElementById("message").innerText = "تم تسجيل البيانات بنجاح ✅";
            this.reset();
        })
        .catch(err => {
            document.getElementById("message").innerText = "حدث خطأ ❌";
        });
});
