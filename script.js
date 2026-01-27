// Function to turn text into Ghost Code
function ghostify() {
    let input = document.getElementById("userInput").value;
    if (input === "") return alert("Please type a message!");

    // Encode message to Base64
    let encoded = btoa(input);
    document.getElementById("outputText").innerText = "GHOST-" + encoded;
    
    // Clear input box
    document.getElementById("userInput").value = "";
}

// Function to turn Ghost Code back into text
function reveal() {
    let input = document.getElementById("userInput").value;
    if (input === "") return alert("Paste the GHOST- code to reveal it!");

    try {
        // Remove the 'GHOST-' prefix and decode
        let cleanCode = input.replace("GHOST-", "");
        let decoded = atob(cleanCode);
        document.getElementById("outputText").innerText = decoded;
    } catch (e) {
        document.getElementById("outputText").innerText = "Invalid Ghost Code!";
    }
}