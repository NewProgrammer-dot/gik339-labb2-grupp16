const checkBoxElement = document.getElementById('divStyle'); //Hämtar id divStyle från html
const textFieldElements = document.getElementsByClassName('textfield'); // Hämtar alla med textfield klassen från html
const buttonElement = document.getElementsByName('Remove')[0]; // Hämtar html remove knappen med dens namn remove
const boxElement = document.querySelector('#box'); // Hämtar elementet med id box via css-selektor

function EventListenerTextField(event) // skapar en eventlistenertextfield funktion
{
    const targetId = event.target.id; // Hämtar och sparar id-attributet från elementet som triggade eventet
    console.log(event.target) // Skriver ut elementet som triggade eventet i konsolen
    if (targetId === 'content') // Kontrollerar om elementets id är "content"
    {
        boxElement.innerHTML = event.target.value; // Skriver ut textfältets värde i div-elementet
}
    }
}
// Kopplar en anonym funktion som lyssnar på förändringar i checkboxen
checkBoxElement.addEventListener('change', () => {
    const colorField = textFieldElements.namedItem('color'); // Hämtar textfältet med id/name "color" ur samlingen
    boxElement.style.backgroundColor = colorField.value; // Ändrar div-elementets bakgrundsfärg till färgen i textfältet
});

// Loopar igenom alla textfält och kopplar eventlyssnaren från Uppgift 5
for (const field of textFieldElements) {
    field.addEventListener('input', EventListenerTextField); // Triggas varje gång användaren skriver i fältet
}

// Kopplar en anonym funktion som lyssnar på klick på knappen
buttonElement.addEventListener('click', () => {
    boxElement.remove(); // Tar bort div-elementet helt från DOM-trädet
});
