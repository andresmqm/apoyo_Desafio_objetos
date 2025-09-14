const propiedades_venta = [
{
    id:0,
nombre: 'Apartamento de lujo en zona exclusiva',
src: 'https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg',
descripcion: 'Este apartamento de lujo está ubicado en una exclusiva zona residencial',
ubicacion: '123 Luxury Lane, Prestige Suburb, CA 45678',
habitaciones: 4,
baños: 4,
costo: 5000,
smoke: false,
pets: false
},

{
    id:1,
nombre: 'Apartamento acogedor en la montaña',
src: 'https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg',
descripcion: 'Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas',
ubicacion: '789 Mountain Road, Summit Peaks, CA 23456',
habitaciones: 2,
baños: 1,
costo: 1200,
smoke: true,
pets: true
},


{
    id:2,
nombre: 'Penthouse de lujo con terraza panorámica',
src: 'https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg',
descripcion: 'Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares',
ubicacion: '567 Skyline Avenue, Skyview City, CA 56789',
habitaciones: 3,
baños: 3,
costo: 4500,
smoke: false,
pets: true
},


{
    id:3,
nombre: 'Casa en conjunto residencial ',
src: 'https64042cbafcb1581427139/furgoneta.jpg',
descripcion: 'Espectacular casa en excelente ubicacion, sector aires de chicureo',
ubicacion: 'el Molino 6, c, 9351053 Colina, Región Metropolitana',
habitaciones: 3,
baños: 3,
costo: 5700,
smoke: true,
pets: true
}
];


let venta = document.querySelector("#venta")
let htmlTemplate = ""


for( ele of propiedades_venta){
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

venta.innerHTML = htmlTemplate






