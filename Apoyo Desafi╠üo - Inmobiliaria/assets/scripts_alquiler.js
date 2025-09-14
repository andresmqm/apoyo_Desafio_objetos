const propiedades_alquiler = [
{
    id: 0,
nombre: 'Apartamento en el centro de la ciudad',
src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=700&q=60',
descripcion: 'Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo',
ubicacion: '123 Main Street, Anytown, CA 91234',
habitaciones: 2,
baños: 2,
costo: 2000,
smoke: false,
pets: true
},
{
    id: 1,
nombre: 'Apartamento luminoso con vista al mar',
src: 'https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
descripcion: 'Este hermoso apartamento ofrece una vista impresionante al mar',
ubicacion: '456 Ocean Avenue, Seaside Town, CA 56789',
habitaciones: 3,
baños: 3,
costo: 2500,
smoke: true,
pets: true
},


{
    id: 2,
nombre: 'Condominio moderno en zona residencial',
src: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60',
descripcion: 'Este elegante condominio moderno está ubicado en una tranquila, zona residencial',
ubicacion: '123 Main Street, Anytown, CA 91234',
habitaciones: 2,
baños: 2,
costo: 2200,
smoke: false,
pets: false
},

{
    id: 3,
nombre: 'Departamento tipo loft',
src: 'https://i0.wp.com/chocale.cl/wp-content/uploads/2019/03/loft-departamento.jpg?resize=800%2C500&ssl=1',
descripcion: 'Elegante departamento con tipologia loft, cercano a estaciones de metro y supermercado',
ubicacion: 'Irarrazaval 5285, Ñuñoa, Region Metropolitana ',
habitaciones: 1,
baños: 1,
costo: 1000,
smoke: true,
pets: false
}
];


let alquiler = document.querySelector("#alquiler")
let htmlTemplate = ""


for( ele of propiedades_alquiler){
    htmlTemplate +=
    `

    <div class="card"id= "${ele.id}>
              <img
                src="${ele.src}"
                class="card-img-top"
                alt="${ele.nombre}"
              />
              <div class="card-body">
                <h5 class="card-title">${ele.nombre}</h5>
                <p class="card-text">${ele.descripcion}</p>
                <p><i class="fas fa-map-marker-alt"></i>${ele.ubicacion}</p>
                <p><i class="fas fa-bed"></i>${ele.habitaciones}</p>
                <p><i class="fas fa-bath"></i>${ele.baños}</p>
                <p><i class="fas fa-dollar-sign"></i>${ele.costo}</p>
                
                 <p style= "color: ${ele.smoke ? "green": "red"}">
                <i class= "${ele.smoke ? "fas fa-smoking" : "fas fa-smoking-ban"}"></i>
                ${ele.smoke ? "Se permite fumar" : "No se permite fumar"}</p>

                <p style= "color: ${ele.pets ? "green": "red"}" >
                <i class= "${ele.pets ? "fas fa paw" : "fas fa-ban"}"></i>
                ${ele.pets ? "Se permite mascotas" : "No se permite mascotas"}</p>
              </div>
   

    `
}

alquiler.innerHTML = htmlTemplate
