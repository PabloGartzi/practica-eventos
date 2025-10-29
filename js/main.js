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
    document.addEventListener('click', (ev) => {
        if(ev.target.matches('.container #menu_inicio li button')){
            const tag = ev.target.id;
            setTagActual(tag);
            pintarParrafoImagenes(tag);
            const imagenesFiltradas = filtrarImagenes(tag);
            pintarImagenes(tag, imagenesFiltradas[0].id, imagenesFiltradas);
        }
        else if(ev.target.matches('.container #img_relacionadas figure img')){
            const tag = getTagActual();
            const imagenesFiltradas = filtrarImagenes(tag);
            pintarImagenes(tag, ev.target.id, imagenesFiltradas);
        }
    });

    /* FUNCIONES */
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
    
    const pintarParrafoImagenes = (tag) => {
        numImagenes = filtrarImagenes(tag).length;
        parrafoNumeroImagenes.textContent = `Se han encontrado ${numImagenes} imagenes de la clase ${tag}`;
    }

    const filtrarImagenes = (tag) => {
        return arrayImagenes.filter((imagen) => imagen.tags.includes(tag));
    }

    const pintarImagenInicio = (newFigure) => {
        imagenPrincipal.append(newFigure);
    }

    const pintarImagenesSecundarias = () => {
        imagenesSecundarias.append(fragment);
    }

    const vaciarFotos = () => {
        imagenPrincipal.innerHTML = "";
        imagenesSecundarias.innerHTML = "";
    }

    const getTagActual = () => {
        return tagActual;
    }

    const setTagActual = (tag) => {
        tagActual = tag;
    }
    /* INVOCACIÓN A LAS FUNCIONES */
    pintarMenu();


});

