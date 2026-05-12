// get the elemenet to ,manipulate and change the text
document.getElementsByClassName("DOM_Header")[0].innerHTML = "I am learning DOM and Events"

document.getElementById("DOM_manipulation").innerHTML = "Manipulating DOM"
document.getElementsByTagName("h3")[0].innerHTML = "<h6> This is the change</h6>"

document.getElementById("first_p").textContent = "<h5>My DOM is Working</h5>"