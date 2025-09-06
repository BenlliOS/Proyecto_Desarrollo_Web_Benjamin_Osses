const validateSelect = (select) => {
  if(!select) return false;
  return true
};


const validateSector = (sector) => {
  if(sector.trim() || !sector === "") return true;
  
  return sector.trim().length <= 100;

};

const validateNombre = (nombre) => {
  if(!nombre) return false;
  let lengthValid = (nombre.trim().length >= 3) && (nombre.trim().length <= 200);
  
  return lengthValid;
}

const validateEmail = (email) => {
  if (!email) return false;
  let lengthValid = (email.length <= 100);

  // validamos el formato
  let re = /^  [^\s@]+@[^\s@]+\.[^\s@]+  $/;
  let formatValid = re.test(email);

  // devolvemos la lógica AND de las validaciones.
  return lengthValid && formatValid;
};


const validatePhoneNumber = (phoneNumber) => {
  if (!phoneNumber || phoneNumber.trim() ==="") return true;



  // validación de formato
  const re = /^\+\d{1,3}\.\d{8,9}$/;
  let formatValid = re.test(phoneNumber);


  return formatValid;
};

const validateFiles = (files) => {
  if (!files) return false;

  // validación del número de archivos
  let lengthValid = 1 <= files.length && files.length <= 5;

  // validación del tipo de archivo
  let typeValid = true;

  for (const file of files) {
    // el tipo de archivo debe ser "image/<foo>" o "application/pdf"
    let fileFamily = file.type.split("/")[0];
    typeValid &&= fileFamily == "image" || file.type == "application/pdf";
  }

  // devolvemos la lógica AND de las validaciones.
  return lengthValid && typeValid;
};



const validateFecha = (fecha) => {
  if (!fecha) return false;


  const fechaActual = new Date();
  const fechaSeleccionada = new Date(fechaString)
  if(fecha < fechaActual) return false;

  return true;



};

const validateNumeroMinimo = (numero) => {
  if (!numero) return false; 

  const num = parseInt(numero, 10);

  return !isNaN(num) && num >= 1&& Number.isInteger(num);
};

const validateIdRedSocial = (id) => {

    if (!id || id.trim() === "") {
        return true;
    }

    const length = id.trim().length;
    return length >= 4 && length <= 50;
};

const validateDescripcion = (descripcion) => {
  if (!descripcion) return true;

  return true;
};
const validateForm = () => {
  // obtener elementos del DOM usando el nombre del formulario.
  let myForm = document.forms["myForm"];
  let region = myForm["region"].value;
  let comuna = myForm["comuna"].value;
  let sector = myForm["sector"].value;
  let nombre = myForm["nombre"].value;
  let email = myForm["email"].value;
  let phoneNumber = myForm["phone"].value;

  let contacto = myForm["contacto"].files;
  let tipo = myForm["tipo"].value;
  let cantidad = myForm["cantidad"].value;
  let edad = myForm["edad"].value;
  let unidad = myForm["unidad"].value;
  let fechaEntrega = myForm["fechaEntrega"].value;
  let descripcion = myForm["descripcion"].value;
  let foto = myForm["foto"].file;

  // variables auxiliares de validación y función.
  let invalidInputs = [];
  let isValid = true;
  const setInvalidInput = (inputName) => {
    invalidInputs.push(inputName);
    isValid &&= false;
  };

  // lógica de validación
  if (!validateSelect(region)) {
    setInvalidInput("Region");
  };
  if (!validateSelect(comuna)) {
    setInvalidInput("Comuna");
  };
  if (!validateSector(sector)) {
    setInvalidInput("Sector");
  };
  if (!validateNombre(nombre)) {
    setInvalidInput("Nombre");
  };
  if (!validateEmail(email)) {
    setInvalidInput("Email");
  };
  if (!validatePhoneNumber(phoneNumber)) {
    setInvalidInput("Número de Celular");
  };
  if (!validateFecha(fechaEntrega)) {
    setInvalidInput("Fecha");
  };
  if (!validateIdRedSocial(contacto)) {
    setInvalidInput("ID de Red Social")
  };
  if (!validateSelect(tipo)) {
    setInvalidInput("Tipo de mascota")
  };
  if (!validateNumeroMinimo(cantidad)) {
    setInvalidInput("Cantidad")
  };
  if (!validateNumeroMinimo(edad)) {
    setInvalidInput("Edad")
  };
  if (!validateSelect(unidad)) {
    setInvalidInput("Unidad de medida de edad")
  };
  if (!validateFiles(foto)) {
    setInvalidInput("Fotos")
  };
  if (!validateDescripcion(descripcion)) {
    setInvalidInput("Descripción")
  };

  // finalmente mostrar la validación
  let validationBox = document.getElementById("val-box");
  let validationMessageElem = document.getElementById("val-msg");
  let validationListElem = document.getElementById("val-list");
  let formContainer = document.querySelector(".main-container");

  if (!isValid) {
    validationListElem.textContent = "";
    // agregar elementos inválidos al elemento val-list.
    for (input of invalidInputs) {
      let listElement = document.createElement("li");
      listElement.innerText = input;
      validationListElem.append(listElement);
    }
    // establecer val-msg
    validationMessageElem.innerText = "Los siguientes campos son inválidos:";

    // aplicar estilos de error
    validationBox.style.backgroundColor = "#ffdddd";
    validationBox.style.borderLeftColor = "#f44336";

    // hacer visible el mensaje de validación
    validationBox.hidden = false;
  } else {
    // Ocultar el formulario
    myForm.style.display = "none";

    // establecer mensaje de éxito
    validationMessageElem.innerText = "¡Formulario válido! ¿Deseas enviarlo o volver?";
    validationListElem.textContent = "";

    // aplicar estilos de éxito
    validationBox.style.backgroundColor = "#ddffdd";
    validationBox.style.borderLeftColor = "#4CAF50";

    // Agregar botones para enviar el formulario o volver
    let submitButton = document.createElement("button");
    submitButton.innerText = "Enviar";
    submitButton.style.marginRight = "10px";
    submitButton.addEventListener("click", () => {
      // myForm.submit();
      // no tenemos un backend al cual enviarle los datos
    });

    let backButton = document.createElement("button");
    backButton.innerText = "Volver";
    backButton.addEventListener("click", () => {
      // Mostrar el formulario nuevamente
      myForm.style.display = "block";
      validationBox.hidden = true;
    });

    validationListElem.appendChild(submitButton);
    validationListElem.appendChild(backButton);

    // hacer visible el mensaje de validación
    validationBox.hidden = false;
  }
};


let submitBtn = document.getElementById("submit-btn");
submitBtn.addEventListener("click", validateForm);
