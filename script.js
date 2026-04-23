function generateQR(){
    let num = document.getElementById("number").value;

    if(num === ""){
        alert("Number দেন বন্ধু!");
        return;
    }

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: "Parcel ID: " + num,
        width: 180,
        height: 180
    });
}