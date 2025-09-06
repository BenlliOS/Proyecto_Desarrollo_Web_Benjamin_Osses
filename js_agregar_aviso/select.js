const data_region = {
"Arica y Parinacota": ["Arica", "Camarones", "Putre", "General Lagos"],
  "Tarapacá": ["Iquique", "Alto Hospicio", "Pozo Almonte", "Camiña", "Colchane", "Huara", "Pica"],
  "Antofagasta": ["Antofagasta", "Mejillones", "Sierra Gorda", "Taltal", "Calama", "Ollagüe", "San Pedro de Atacama", "Tocopilla", "María Elena"],
  "Atacama": ["Copiapó", "Caldera", "Tierra Amarilla", "Chañaral", "Diego de Almagro", "Vallenar", "Alto del Carmen", "Freirina", "Huasco"],
  "Coquimbo": ["La Serena", "Coquimbo", "Andacollo", "La Higuera", "Paihuano", "Vicuña", "Illapel", "Canela", "Los Vilos", "Salamanca", "Ovalle", "Combarbalá", "Monte Patria", "Punitaqui", "Río Hurtado"],
  "Valparaíso": ["Valparaíso", "Viña del Mar", "Concón", "Quilpué", "Villa Alemana", "Quillota", "La Calera", "Limache", "Olmué", "San Antonio", "Cartagena", "Santo Domingo", "Los Andes", "San Felipe"],
  "Metropolitana de Santiago": ["Santiago", "Providencia", "Las Condes", "Ñuñoa", "La Florida", "Maipú", "Puente Alto", "San Bernardo", "Melipilla", "Talagante", "Colina", "Pirque", "Buin", "Paine"],
  "O’Higgins": ["Rancagua", "Machalí", "Graneros", "San Fernando", "Santa Cruz", "Chimbarongo", "Pichilemu", "Navidad", "Litueche"],
  "Maule": ["Talca", "Curicó", "Linares", "Cauquenes", "Constitución", "Maule", "San Javier", "Parral"],
  "Ñuble": ["Chillán", "Chillán Viejo", "San Carlos", "Bulnes", "Yungay", "Cobquecura", "Quillón"],
  "Biobío": ["Concepción", "Talcahuano", "Hualpén", "Coronel", "San Pedro de la Paz", "Lota", "Chiguayante", "Los Ángeles", "Nacimiento", "Cabrero", "Yumbel", "Curanilahue", "Lebu"],
  "La Araucanía": ["Temuco", "Padre Las Casas", "Villarrica", "Pucón", "Angol", "Victoria", "Lautaro", "Collipulli"],
  "Los Ríos": ["Valdivia", "Corral", "Lanco", "Mariquina", "Panguipulli", "La Unión", "Río Bueno", "Futrono", "Paillaco"],
  "Los Lagos": ["Puerto Montt", "Puerto Varas", "Castro", "Ancud", "Quellón", "Osorno", "Purranque", "San Pablo"],
  "Aysén": ["Coyhaique", "Puerto Aysén", "Cisnes", "Chile Chico", "Cochrane", "Guaitecas", "Río Ibáñez", "O’Higgins"],
  "Magallanes y de la Antártica Chilena": ["Punta Arenas", "Puerto Natales", "Porvenir", "Cabo de Hornos (Puerto Williams)"]
};
const data_contacto = ["Whatsapp","Telegram","X","Instagram","Tiktok", "Otra"];


const selectContacto = () => {
  let contactoSelect = document.getElementById("contacto");
  for (const contacto of data_contacto){
      let option = document.createElement("option");
      option.value = contacto;
      option.text = contacto;
      contactoSelect.appendChild(option);    
  }
}

const selectRegiones = () => {
  let regionSelect = document.getElementById("region");
  for (const region in data_region) {
      let option = document.createElement("option");
      option.value = region;
      option.text = region;
      regionSelect.appendChild(option);
  }
};

const updateComunas = () => {
  let regionSelect = document.getElementById("region");
  let comunaSelect = document.getElementById("comuna");
  let selectedRegion = regionSelect.value;

  comunaSelect.innerHTML = '<option value="">Seleccione una Comuna</option>';
  if (data_region[selectedRegion]) {
      data_region[selectedRegion].forEach(comuna => {
          let option = document.createElement("option");
          option.value = comuna;
          option.text = comuna;
          comunaSelect.appendChild(option);
      });
  }
};

function changeArguments() {
  const contactoSelect = document.getElementById("contacto");
  const reasonLabel = document.querySelector("label[for='comments']");
  const reasonTextarea = document.getElementById("comments");
  if (contactoSelect.value !== "") {
      reasonLabel.style.display = "block";
      reasonTextarea.style.display = "block";
  } else {
      reasonLabel.style.display = "none";
      reasonTextarea.style.display = "none";
  }



}

document.getElementById("region").addEventListener("change", updateComunas);
document.getElementById("contacto").addEventListener("change", changeArguments);

window.onload = () => {
  changeArguments();
  selectContacto();
  selectRegiones();

};