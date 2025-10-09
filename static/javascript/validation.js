const validateSelect = (select) => {
  if(!select) return false;
  return true
};


const validateSector = (sector) => {
  if(!sector) return true;
  let lengthValid = sector.trim().length <= 100;
  return lengthValid;
};

const validateName = (nombre) => {
  if(!nombre) return false;
  let lengthValid = (nombre.trim().length >= 3) && (nombre.trim().length <= 200);
  
  return lengthValid;
};



const validateDate = (dateString) => {
  if (!dateString) return false; // Campo obligatorio
  
  const inputDate = new Date(dateString);
  const now = new Date();

  return inputDate >= now;
};











const validateEmail = (email) => {
  if (!email) return false;
  let lengthValid = (email.length <= 100);

  // validamos el formato
  let re = /^[\w.-]+@[a-zA-Z_]+\.[a-zA-Z]{2,3}$/;
  let formatValid = re.test(email);

  // devolvemos la lógica AND de las validaciones.
  return lengthValid && formatValid;
};


const validatePhoneNumber = (phoneNumber) => {
  if (!phoneNumber) return true;


  let re = /^\+\d{3}\.\d{8}$/;
  let formatValid = re.test(phoneNumber);

  return formatValid
};
const validateNumber = (number) => {
  if (!number) return false; 
  const isNumber = /^[1-9]\d*$/.test(number); 
  return isNumber;
};
const validateFiles = (files) => {
  if (!files) return false;


  let lengthValid = 1 <= files.length && files.length <= 5;


  let typeValid = true;

  for (const file of files) {
 
    let fileFamily = file.type.split("/")[0];
    typeValid &&= fileFamily == "image" || file.type == "application/pdf";
  }

  return lengthValid && typeValid;
};

const validateContactInfo = (contactMethod, contactId) => {

  if (!contactMethod) return true;


  if (!contactId) return false;
  
  const lengthValid = contactId.trim().length >= 4 && contactId.trim().length <= 50;
  return lengthValid;
};
const validateForm = () => {
  let myForm = document.forms["myForm"];
  let region = myForm["region"].value;
  let comuna = myForm["comuna"].value;
  let email = myForm["email"].value;
  let phoneNumber = myForm["phone"].value;
  let name = myForm["nombre"].value;
  let files = myForm["foto"].files;
  let contactId = myForm["contacto"].value; 
  let tipoMascota = myForm["tipo"].value; 
  let cantidad = myForm["cantidad"].value; 
  let edad = myForm["edad"].value; 
  let unidadEdad = myForm["unidad"].value; 
  let fechaEntrega = myForm["fechaEntrega"].value;  
  let contacto = myForm["contacto"].value;
  let sector = myForm["sector"].value;

  let invalidInputs = [];
  let isValid = true;
  const setInvalidInput = (inputName) => {
    invalidInputs.push(inputName);
    isValid &&= false;
  };

  if (!validateSelect(region)) {
    setInvalidInput("Región");
  }
  if (!validateSelect(comuna)) {
    setInvalidInput("Comuna");
  }
  if (!validateSector(sector)) {
    setInvalidInput("Sector");
  }
  if (!validateName(name)) {
    setInvalidInput("Nombre");
  }
  if (!validateEmail(email)) {
    setInvalidInput("Email");
  }
  if (!validatePhoneNumber(phoneNumber)) {
    setInvalidInput("Número de Teléfono (formato +569.12345678)");
  }
  if (!validateContactInfo(contacto, contactId)) {
    setInvalidInput("ID de Contacto ");
  }
  if (!validateSelect(tipoMascota)) {
    setInvalidInput("Tipo de mascota");
  }
  if (!validateNumber(cantidad)) {
    setInvalidInput("Cantidad");
  }
  if (!validateNumber(edad)) {
    setInvalidInput("Edad");
  }
  if (!validateSelect(unidadEdad)) {
    setInvalidInput("Unidad de medida de edad");
  }
  if (!validateDate(fechaEntrega)) {
    setInvalidInput("Fecha de entrega");
  }
  if (!validateFiles(files)) {
    setInvalidInput("Fotos");
  }

  // mostrar resultado
  let validationBox = document.getElementById("val-box");
  let validationMessageElem = document.getElementById("val-msg");
  let validationListElem = document.getElementById("val-list");
  let formContainer = document.querySelector(".main-container");

  if (!isValid) {
    validationListElem.textContent = "";
    for (input of invalidInputs) {
      let listElement = document.createElement("li");
      listElement.innerText = input;
      validationListElem.append(listElement);
    }
    validationMessageElem.innerText = "Los siguientes campos son inválidos:";
    validationBox.style.backgroundColor = "#ffdddd";
    validationBox.style.borderLeftColor = "#f44336";
    validationBox.hidden = false;
  } else {
    myForm.style.display = "none";
    validationMessageElem.innerText = "¡Formulario válido! ¿Deseas enviarlo o volver?";
    validationListElem.textContent = "";
    validationBox.style.backgroundColor = "#ddffdd";
    validationBox.style.borderLeftColor = "#4CAF50";

    let submitButton = document.createElement("button");
    submitButton.innerText = "Enviar";
    submitButton.style.marginRight = "10px";
    submitButton.addEventListener("click", () => {
      alert("Formulario enviado (simulado).");
    });

    let backButton = document.createElement("button");
    backButton.innerText = "Volver";
    backButton.addEventListener("click", () => {
      myForm.style.display = "block";
      validationBox.hidden = true;
    });

    validationListElem.appendChild(submitButton);
    validationListElem.appendChild(backButton);
    validationBox.hidden = false;
  }
};



let submitBtn = document.getElementById("submit-btn");
submitBtn.addEventListener("click", validateForm);
