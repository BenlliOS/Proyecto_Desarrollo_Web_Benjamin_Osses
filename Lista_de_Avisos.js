window.onload = () => {        // Seleccionamos todas las filas que tienen un atributo 'id' y guardamos datos
        document.querySelectorAll('tr[id]').forEach(fila => {
            fila.addEventListener('click', () => {

                const celdas = fila.getElementsByTagName('td');
                const fechaPub = celdas[0].innerText;
                const fechaEnt = celdas[1].innerText;
                const comuna = celdas[2].innerText;
                const sector = celdas[3].innerText;
                const desc = celdas[4].innerText.replace(/\n/g, ' - '); 
                const contacto = celdas[5].innerText;
                const imgSrc = celdas[6].querySelector('img').src;


                const url = `detalle.html?fechaPub=${encodeURIComponent(fechaPub)}&fechaEnt=${encodeURIComponent(fechaEnt)}&comuna=${encodeURIComponent(comuna)}&sector=${encodeURIComponent(sector)}&desc=${encodeURIComponent(desc)}&contacto=${encodeURIComponent(contacto)}&img=${encodeURIComponent(imgSrc)}`;


                window.location.href = url;
            });
        });
    };