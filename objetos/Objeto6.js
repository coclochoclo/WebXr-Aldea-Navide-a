import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

// Espacio para colocar los objetos
//Piso
var piso = new THREE.BoxGeometry(40,2.5,40);
var material1 = new THREE.MeshLambertMaterial({
    color:0x400A1E, side: THREE.DoubleSide,
})
var mesh1 = new THREE.Mesh(piso,material1);
//scene.add(mesh1);
mesh1.position.set(0,0,0);
mesh1.castShadow = true;

//Paredes
var pared1 = new THREE.BoxGeometry(42,22,1);
var mesh2 = new THREE.Mesh(pared1,material1);
//scene.add(mesh2);
mesh2.position.set(0,9.75,-20.5);
mesh2.castShadow = true;

var pared2 = new THREE.BoxGeometry(1,22,42);
var mesh3 = new THREE.Mesh(pared2,material1);
//scene.add(mesh3);
mesh3.position.set(20.9,9.75,0);
mesh3.castShadow = true;

var pared3 = new THREE.BoxGeometry(1,22,42);
var mesh4 = new THREE.Mesh(pared3,material1);
//scene.add(mesh4);
mesh4.position.set(-21,9.75,0);
mesh4.castShadow = true;

var pared4 = new THREE.BoxGeometry(42,22,1);
var mesh5 = new THREE.Mesh(pared4,material1);
//scene.add(mesh5);
mesh5.position.set(0,9.75,20.5);
mesh5.castShadow = true;

//Techo
var piso = new THREE.BoxGeometry(30,30,42);
var mesh6 = new THREE.Mesh(piso,material1);
//scene.add(mesh6);
mesh6.position.set(0,20,0);
mesh6.rotation.set(0,0,.78);
mesh6.castShadow = true;

//Techo borde
var bordet = new THREE.BoxGeometry(33,2,45);
var texture1 = new THREE.TextureLoader().load("./assets/nieve.jpg");
var material2 = new THREE.MeshLambertMaterial({map:texture1});
var mesh7 = new THREE.Mesh(bordet,material2);
//scene.add(mesh7);
mesh7.position.set(-11.2,31,0);
mesh7.rotation.set(0,0,0.77);
mesh7.castShadow = true;

var bordet2 = new THREE.BoxGeometry(33,2,45);
var mesh8 = new THREE.Mesh(bordet2,material2);
//scene.add(mesh8);
mesh8.position.set(11.2,31,0);
mesh8.rotation.set(0,0,-0.77);
mesh8.castShadow = true;

////"Marco izq."
var marco1 = new THREE.BoxGeometry(8,11,1);
var material4 = new THREE.MeshLambertMaterial({
    color:0x240912, 
})
var mesh9 = new THREE.Mesh(marco1,material4);
//scene.add(mesh9);
mesh9.position.set(-14,14,20.9);
mesh9.castShadow = true;

////"Marco der."
var mesh10 = new THREE.Mesh(marco1,material4);
//scene.add(mesh10);
mesh10.position.set(14,14,20.9);
mesh10.castShadow = true;

////"Marco lado izq."
var marco1 = new THREE.BoxGeometry(1,11,25);
var mesh11 = new THREE.Mesh(marco1,material4);
//scene.add(mesh11);
mesh11.position.set(-21.5,12,0);

////"Marco lado der."
var mesh12 = new THREE.Mesh(marco1,material4);
//scene.add(mesh12);
mesh12.position.set(21.5,12,0);

//Ventanas 
////"Cristal" delante
var ventana1 = new THREE.BoxGeometry(6,9,1);
var texture1 = new THREE.TextureLoader().load("./assets/luz.jpg");
var material3 = new THREE.MeshLambertMaterial({map:texture1});
var mesh19 = new THREE.Mesh(ventana1,material3);
//scene.add(mesh13);
mesh19.position.set(-14,14,21);

var mesh14 = new THREE.Mesh(ventana1,material3);
//scene.add(mesh14);
mesh14.position.set(14,14,21);

////"Cristal" lado izq.
var ventana1 = new THREE.BoxGeometry(1,9,23);
var mesh13 = new THREE.Mesh(ventana1,material3);
//scene.add(mesh13);
mesh13.position.set(-21.7,12,0);

////"Cristal" lado der.
var mesh20 = new THREE.Mesh(ventana1,material3);
//scene.add(mesh14);
mesh20.position.set(21.7,12,0);

//Puerta
var puerta = new THREE.BoxGeometry(7,13,1);
var mesh15 = new THREE.Mesh(puerta,material4);
//scene.add(mesh15);
mesh15.position.set(0,5.3,21);

var pomo = new THREE.SphereGeometry(.5, 50, 50);
var mesh16= new THREE.Mesh(pomo,material3);
//scene.add(mesh16);
mesh16.position.set(-2,5,21.5);

//Corona
var corona = new THREE.TorusKnotGeometry(1,0.2,30,10,2,9);
var material5 = new THREE.MeshLambertMaterial({
    color:0x108F1E, side: THREE.DoubleSide,
})
var mesh17 = new THREE.Mesh(corona,material5);
//scene.add(mesh17);
mesh17.position.set(0,9,21.7);

var mono = new THREE.OctahedronGeometry(1, 1);
var material6 = new THREE.MeshLambertMaterial({
    color:0x8F1010, side: THREE.DoubleSide,
})
var mesh18 = new THREE.Mesh(mono,material6);
//scene.add(mesh18);
mesh18.position.set(0,9,22);

/////Luces
var lu01 = new THREE.PointLight(0xffffff,5,50,10);
lu01.position.set(0,60,0);
//scene.add(lu01);
var helper01 = new THREE.PointLightHelper(lu01);
//scene.add(helper01);

var lu02 = new THREE.PointLight(0xF7FF8A,5,50,10);
lu02.position.set(-13,15,24);
//scene.add(lu02);
var helper02 = new THREE.PointLightHelper(lu02);
//scene.add(helper02);

var lu03 = new THREE.PointLight(0xF7FF8A,5,50,10);
lu03.position.set(13,15,24);
//scene.add(lu03);
var helper03 = new THREE.PointLightHelper(lu03);
//scene.add(helper03);

var lu04 = new THREE.PointLight(0xF7FF8A,5,50,10);
lu04.position.set(-25,13,0);
//scene.add(lu04);
var helper04 = new THREE.PointLightHelper(lu04);
//scene.add(helper04);

var lu05 = new THREE.PointLight(0xF7FF8A,5,50,10);
lu05.position.set(25,13,0);
//scene.add(lu05);
var helper05 = new THREE.PointLightHelper(lu05);
//scene.add(helper05);

        const ESC06 = new THREE.Group();
    ESC06.add(mesh1, mesh2, mesh3, mesh4, mesh5, mesh6, mesh7, mesh8, mesh9, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, lu01, lu02, lu03, lu04, lu05);
    ESC06.position.set(x,y,z);
    
    return ESC06;
    }