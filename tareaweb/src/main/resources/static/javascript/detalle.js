
        document.addEventListener('DOMContentLoaded', () => {

            const params = new URLSearchParams(window.location.search);

   
            document.getElementById('fechaPub').textContent = params.get('fechaPub');
            document.getElementById('fechaEnt').textContent = params.get('fechaEnt');
            document.getElementById('comuna').textContent = params.get('comuna');
            document.getElementById('sector').textContent = params.get('sector');
            document.getElementById('desc').textContent = params.get('desc');
            document.getElementById('contacto').textContent = params.get('contacto');
            
            const imgSrc = params.get('img');
            document.getElementById('pet-image').src = imgSrc;


            const modal = document.getElementById('image-modal');
            const petImage = document.getElementById('pet-image');
            const modalImg = document.getElementById('modal-img');
            const closeModalBtn = document.getElementById('close-modal');


            petImage.addEventListener('click', () => {
                modal.style.display = 'flex';
                modalImg.src = imgSrc;
            });

            closeModalBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        });