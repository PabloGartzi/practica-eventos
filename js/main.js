document.addEventListener('DOMContentLoaded', () => {   
    /* VARIABLES */
    /* capturar elementos DOM */
    const menu = document.querySelector('.container #menu_inicio');
    const parrafoNumeroImagenes = document.querySelector('.container #img_parrafo1');
    const imagenPrincipal = document.querySelector('#img_principal');
    const imagenesSecundarias = document.querySelector('#img_relacionadas');

    let tagActual;
    const urlBase = "assets";

    const fragment = document.createDocumentFragment();

    const arrayImagenes = [
        {
            id: 1,
            src: `${urlBase}/viajes/viajes-1.jpg`,
            alt: 'Imagen del viaje uno',
            titulo: "Titulo del viaje 1",
            texto: "textooooooooo",
            tags:['edificio', 'arena', 'cosa']
        },
        {
            id: 2,
            src: `${urlBase}/viajes/viajes-2.jpg`,
            alt: 'Imagen del viaje dos',
            titulo: "Titulo del viaje 2",
            texto: "textooooooooo",
            tags:['mar', 'señales']
        },
        {
            id: 3,
            src: `${urlBase}/viajes/viajes-3.jpg`,
            alt: 'Imagen del viaje tres',
            titulo: "Titulo del viaje 3",
            texto: "textooooooooo",
            tags:['mar', 'cosa']
        },
        {
            id: 4,
            src: `${urlBase}/viajes/viajes-4.jpg`,
            alt: 'Imagen del viaje cuatro',
            titulo: "Titulo del viaje 4",
            texto: "textooooooooo",
            tags:['mar', 'cosa']
        },
        {
            id: 5,
            src: `${urlBase}/viajes/viajes-5.jpg`,
            alt: 'Imagen del viaje cinco',
            titulo: "Titulo del viaje 5",
            texto: "textooooooooo",
            tags:['arena', 'cosa']
        },
        {
            id: 6,
            src: `${urlBase}/viajes/viajes-6.jpg`,
            alt: 'Imagen del viaje seis',
            titulo: "Titulo del viaje 6",
            texto: "textooooooooo",
            tags:['arena', 'señales']
        },
        {
            id: 7,
            src: `${urlBase}/viajes/viajes-7.jpg`,
            alt: 'Imagen del viaje siete',
            titulo: "Titulo del viaje 7",
            texto: "textooooooooo",
            tags:['edificio', 'señales']
        },
    ]


    /* EVENTOS */
    // delegación
    // Delegación de eventos: controla clicks tanto en los botones del menú como en las imágenes relacionadas
    document.addEventListener('click', (ev) => {
        // Evento: click en un botón del menú
        if(ev.target.matches('.container #menu_inicio li button')){
            const tag = ev.target.id;
            setTagActual(tag);
            pintarParrafoImagenes(tag);
            const imagenesFiltradas = filtrarImagenes(tag);
            pintarImagenes(tag, imagenesFiltradas[0].id, imagenesFiltradas);
        }
        // Evento: click en una imagen relacionada
        else if(ev.target.matches('.container #img_relacionadas figure img')){
            const tag = getTagActual();
            const imagenesFiltradas = filtrarImagenes(tag);
            pintarImagenes(tag, ev.target.id, imagenesFiltradas);
        }
    });

    /* FUNCIONES */

    /**
     * Genera dinámicamente el menú de botones a partir de los tags de todas las imágenes (Sin repetir tags).
     * returns {void}
     */
    const pintarMenu = () => {
        //Creamos el array de tags
        let arrayTags = [];
        arrayImagenes.forEach((imagen) => {
            arrayTags = arrayTags.concat(imagen.tags);
        });
        arrayTags = arrayTags.filter((tag, index) => {return arrayTags.indexOf(tag) === index})
        //Recorremos el array de tags y por cada uno hacemos un boton
        arrayTags.forEach((element) => {
            const newLi = document.createElement("LI");
            const miBoton = document.createElement('BUTTON');
            miBoton.id = element;
            miBoton.textContent = element;
            newLi.append(miBoton);
            fragment.append(newLi);
        });
        menu.append(fragment)
    }


    /**
     * Muestra la imagen principal y las imágenes relacionadas según el tag seleccionado.
     * param {string} tag - Etiqueta seleccionada.
     * param {number} idImagen - ID de la imagen principal.
     * param {Imagen[]} imgFiltradas - Lista de imágenes filtradas por tag.
     * returns {void}
     */
    const pintarImagenes = (tag, idImagen, imgFiltradas) => {
        /* ================================ VACIAMOS PRIMERO LAS ANTERIORES IMAGENES Y LA FRASE ================================= */
        vaciarFotos();

        /* ================================ FILTRAMOS LAS IMAGENES POR SU TAG ================================ */
        const imagenesFiltradas = imgFiltradas;

        /* ================================ RECORREMOS LA LISTA DE IMAGENES FILTRADAS ================================ */
        imagenesFiltradas.forEach((imagen, indice) => {
            const newFigure = document.createElement("FIGURE");
            const newP = document.createElement("P");
            newP.textContent = imagen.titulo; 
            const newImg = document.createElement("IMG");
            newImg.src = imagen.src;
            newImg.id = imagen.id

            newFigure.append(newP, newImg);

            if(imagenesFiltradas[indice].id == idImagen){
                pintarImagenInicio(newFigure);
            }
            else{
                fragment.append(newFigure);
            }
        });
        pintarImagenesSecundarias();

    }
    

    /**
     * Actualiza el párrafo que indica el número de imágenes encontradas para un tag.
     * param {string} tag - Etiqueta seleccionada.
     * returns {void}
     */
    const pintarParrafoImagenes = (tag) => {
        numImagenes = filtrarImagenes(tag).length;
        parrafoNumeroImagenes.textContent = `Se han encontrado ${numImagenes} imagenes de la clase ${tag}`;
    }

    /**
     * Filtra las imágenes por una etiqueta específica.
     * param {string} tag - Etiqueta por la que se filtrarán las imágenes.
     * returns {Imagen[]} Lista de imágenes que contienen el tag.
     */
    const filtrarImagenes = (tag) => {
        return arrayImagenes.filter((imagen) => imagen.tags.includes(tag));
    }

    /**
     * Inserta la imagen principal en el contenedor principal.
     * param {HTMLElement} newFigure - Figura HTML con la imagen principal.
     * returns {void}
     */
    const pintarImagenInicio = (newFigure) => {
        imagenPrincipal.append(newFigure);
    }

    /**
     * Inserta las imágenes relacionadas (secundarias) en su contenedor.
     * returns {void}
     */
    const pintarImagenesSecundarias = () => {
        imagenesSecundarias.append(fragment);
    }

    /**
     * Limpia los contenedores de imágenes antes de introducir nuevas.
     * returns {void}
     */
    const vaciarFotos = () => {
        imagenPrincipal.innerHTML = "";
        imagenesSecundarias.innerHTML = "";
    }

    /**
     * Devuelve la etiqueta tag actualmente seleccionada.
     * returns {string} Tag actual.
     */
    const getTagActual = () => {
        return tagActual;
    }

    /**
     * Establece el tag actual seleccionado.
     * param {string} tag - Tag seleccionado.
     * returns {void}
     */
    const setTagActual = (tag) => {
        tagActual = tag;
    }


    /* INVOCACIÓN A LAS FUNCIONES */
    pintarMenu();
});

