/* cookie = a small text file stored on your computer used to remember information about the user saved in name=value pairs */
// document.cookie = "firstName=SpongeBob; expires= Sun, 1 January 2030 12:00:000; path=/"

function setCookie(name, value, daysToLive){
    const date = new Date();
    date.setTime(date.getTime() + (daysToLive * 24 * 60 * 60 *100));
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value}; ${expires}; path=/`;
}
setCookie("email", "sponge@gmail.con", 365);
setCookie("firstName", "SpongeBob", 365);
setCookie("lastName", "SquarePants", 365);
console.log(document.cookie);

function deleteCookie(name){
    setCookie(name, null, null);
}

function getCookie(name){
    const cDecoded = decodeURIComponent(document.cookie);
    console.log(cDecoded);
    const cArray = cDecoded.split("; ");
    console.log(cArray);
    let result = null;

    cArray.forEach(element => {
        if (element.indexOf(name) == 0){
            result = element.substring(name.length + 1);
        }
    })
    return result;
}

console.log(getCookie("firstName"));
console.log(getCookie("lastName"));