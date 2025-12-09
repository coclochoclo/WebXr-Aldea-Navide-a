import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

    //Cuerpo
var bola1 = new THREE.SphereGeometry(5, 50, 50);
var material1 = new THREE.MeshLambertMaterial({
    color:0xE2EAF4, side: THREE.DoubleSide,
})
var mesh01= new THREE.Mesh(bola1,material1);
//scene.add(mesh01);
mesh01.position.set(0,5,0);
mesh01.castShadow = true;

var bola2 = new THREE.SphereGeometry(3.5, 50, 50);
var mesh02= new THREE.Mesh(bola2,material1);
//scene.add(mesh02);
mesh02.position.set(0,12.5,0);
mesh02.castShadow = true;

//Sombrero
var largo = new THREE.CylinderGeometry(2, 2, 4, 50);
var material2 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide,
})
var mesh03= new THREE.Mesh(largo,material2);
//scene.add(mesh03);
mesh03.position.set(0,17,0);
mesh03.castShadow = true;

var ancho = new THREE.CylinderGeometry(3, 3, 2, 50);
var mesh04= new THREE.Mesh(ancho,material2);
//scene.add(mesh04);
mesh04.position.set(0,16,0);
mesh04.castShadow = true;

//Cara
      //Ojos
var ojo1 = new THREE.SphereGeometry(.5, 50, 50);
var material3 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide,
})
var mesh05= new THREE.Mesh(ojo1,material3);
//scene.add(mesh05);
mesh05.position.set(-1,13,3.5);
mesh05.castShadow = true;

var mesh06= new THREE.Mesh(ojo1,material3);
//scene.add(mesh06);
mesh06.position.set(1,13,3.5);
mesh06.castShadow = true;

    //Nariz
var nariz = new THREE.CylinderGeometry(0, .5, 3, 50);
var material4 = new THREE.MeshLambertMaterial({
    color:0xFFB800, side: THREE.DoubleSide,
})
var mesh07= new THREE.Mesh(nariz,material4);
//scene.add(mesh07);
mesh07.position.set(0,12,4);
mesh07.rotation.set(1.5, 0 , 0);
mesh07.castShadow = true;

//Botones
var boton1 = new THREE.SphereGeometry(0.5, 50, 50);
var mesh08= new THREE.Mesh(boton1,material3);
//scene.add(mesh08);
mesh08.position.set(0,6.5,4.7);
mesh08.castShadow = true;

var boton2 = new THREE.SphereGeometry(0.5, 50, 50);
var mesh09= new THREE.Mesh(boton2,material3);
//scene.add(mesh09);
mesh09.position.set(0,4.5,5);
mesh09.castShadow = true;

//Bufanda
var bufanda = new THREE.CylinderGeometry(3, 3, 6, 50);
var texture1 = new THREE.TextureLoader().load("./assets/buf.jpeg");
var material6 = new THREE.MeshLambertMaterial({map:texture1});
var mesh10= new THREE.Mesh(bufanda,material6);
//scene.add(mesh10);
mesh10.position.set(0,7.5,0);
mesh10.castShadow = true;

var bufanda2 = new THREE.BoxGeometry(2.2,6,.5);
var mesh011 = new THREE.Mesh(bufanda2,material6);
//scene.add(mesh011);
mesh011.position.set(-1.5,7.5,4);
mesh011.rotation.set(-0.5, 0, -0.3);
mesh011.castShadow = true;

    const ESC01 = new THREE.Group();
ESC01.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh011);
ESC01.position.set(x,y,z);

return ESC01;
}