const data = {
  "Arica y Parinacota": ["Arica", "Camarones", "General Lagos", "Putre"],
  "Tarapacá": ["Alto Hospicio", "Camiña", "Colchane", "Huara", "Iquique", "Pica", "Pozo Almonte"],
  "Antofagasta": ["Antofagasta", "Calama", "María Elena", "Mejillones", "Ollagüe", "San Pedro de Atacama", "Sierra Gorda", "Taltal", "Tocopilla"],
  "Atacama": ["Alto del Carmen", "Caldera", "Chañaral", "Copiapó", "Diego de Almagro", "Freirina", "Huasco", "Tierra Amarilla", "Vallenar"],
  "Coquimbo": ["Andacollo", "Canela", "Coquimbo", "Combarbalá", "Illapel", "La Higuera", "La Serena", "Los Vilos", "Monte Patria", "Ovalle", "Paiguano", "Punitaqui", "Río Hurtado", "Salamanca", "Vicuña"],
  "Valparaíso": ["Cabildo", "Calle Larga", "Casablanca", "Catemu", "Concón", "El Quisco", "El Tabo", "Hijuelas", "Isla de Pascua", "Juan Fernández", "La Cruz", "La Ligua", "Los Andes", "Papudo", "Petorca", "Puchuncaví", "Putaendo", "Quilpué", "Quintero", "Rinconada de Los Andes", "San Antonio", "San Esteban", "Santa María", "Santo Domingo", "Valparaíso", "Villa Alemana", "Viña del Mar", "Zapallar"],
  "Región Metropolitana de Santiago": ["Alhué", "Buin", "Calera de Tango", "Cerrillos", "Cerro Navia", "Colina", "Conchalí", "Curacaví", "El Bosque", "El Monte", "Estación Central", "Huechuraba", "Independencia", "Isla de Maipo", "La Cisterna", "La Florida", "La Granja", "La Pintana", "La Reina", "Las Condes", "Lampa", "Lo Barnechea", "Lo Espejo", "Lo Prado", "Macul", "Maipú", "María Pinto", "Melipilla", "Ñuñoa", "Padre Hurtado", "Paíné", "Pedro Aguirre Cerda", "Peñaflor", "Peñalolén", "Pudahuel", "Puente Alto", "Quilicura", "Quinta Normal", "Recoleta", "Renca", "San Bernardo", "San Joaquín", "San José de Maipo", "San Miguel", "San Ramón", "Santiago", "Talagante", "Tiltil", "Vitacura"],
  "Libertador General Bernardo O'Higgins": ["Chépica", "Chimbarongo", "Codegua", "Coinco", "Coltauco", "Doñihue", "Graneros", "Las Cabras", "Litueche", "Machalí", "Malloa", "Marchihue", "Mostazal", "Navidad", "Olivar", "Paredones", "Peumo", "Pichidegua", "Pichilemu", "Quinta de Tilcoco", "Rancagua", "Requínoa", "San Fernando", "San Vicente"],
  "Maule": ["Cauquenes", "Chanco", "Chimbarongo", "Colbún", "Constitución", "Curepto", "Curicó", "Empedrado", "Hualañé", "Linares", "Longaví", "Maule", "Molina", "Parral", "Pencahue", "Pelluhue", "Pelarco", "Pencahue", "Pelluhue", "Pelarco", "Pelluhue", "Pencahue", "San Clemente", "San Rafael", "San Vicente de Pélarco", "Teno", "Te‑Cancha", "Tomas"]
};


const poblarRegiones = () => {
  let regionSelect = document.getElementById("region");
  for (const region in data) {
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
  if (data[selectedRegion]) {
      data[selectedRegion].forEach(comuna => {
          let option = document.createElement("option");
          option.value = comuna;
          option.text = comuna;
          comunaSelect.appendChild(option);
      });
  }
};

function changeArguments() {
  const comunaSelect = document.getElementById("comuna");

  if (comunaSelect.value !== "") {
      reasonLabel.style.display = "block";
      reasonTextarea.style.display = "block";
  } else {
      reasonLabel.style.display = "none";
      reasonTextarea.style.display = "none";
  }
}

document.getElementById("region").addEventListener("change", updateComunas);
document.getElementById("comuna").addEventListener("change", changeArguments);

window.onload = () => {
  poblarRegiones();
  changeArguments();
};