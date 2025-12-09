import * as THREE from "../js/three.module.js";

export default function E01({x,y,z}){

// Espacio para colocar los objetos
    //Base
var base = new THREE.BoxGeometry(15,1,30);
var material1 = new THREE.MeshLambertMaterial({
    color:0x6E4800, 
})
var mesh01 = new THREE.Mesh(base,material1);
//scene.add(mesh01);
mesh01.position.set(0,10,0);
mesh01.castShadow = true;

//Lateral izq
var lateral = new THREE.BoxGeometry(1,8,30);
var material2 = new THREE.MeshLambertMaterial({
    color:0x691200, 
})
var material3 = new THREE.MeshLambertMaterial({
    color:0x570F02, 
})
var mesh02 = new THREE.Mesh(lateral,material3);
//scene.add(mesh02);
mesh02.position.set(-8,13.5,0);
mesh02.castShadow = true;

//Lateral der
var mesh03 = new THREE.Mesh(lateral,material3);
//scene.add(mesh03);
mesh03.position.set(8,13.5,0);
mesh03.castShadow = true;

//Parte trasera
var lateral = new THREE.BoxGeometry(17,10,1);
var mesh04 = new THREE.Mesh(lateral,material2);
//scene.add(mesh04);
mesh04.position.set(0,14.5,-15.5);
mesh04.castShadow = true;

//Parte delantera
var lateral = new THREE.BoxGeometry(17,5,1);
var mesh05 = new THREE.Mesh(lateral,material2);
//scene.add(mesh05);
mesh05.position.set(0,12,15.5);
mesh05.castShadow = true;

/////Decoracion lateral izq
var deco = new THREE.CylinderGeometry(1,1,17,50);
var material4 = new THREE.MeshLambertMaterial({
    color:0xEBE22F, 
})
var mesh06 = new THREE.Mesh(deco,material4);
//scene.add(mesh06);
mesh06.position.set(0,20,-15);
mesh06.rotation.set(0,0,1.58);
mesh06.castShadow = true;

var deco2 = new THREE.CylinderGeometry(1,1,30,50);
var mesh07 = new THREE.Mesh(deco2,material4);
//scene.add(mesh07);
mesh07.position.set(-8,18,0);
mesh07.rotation.set(1.58,0,0);
mesh07.castShadow = true;

var deco2 = new THREE.CylinderGeometry(1,1,30,50);
var mesh08 = new THREE.Mesh(deco2,material4);
//scene.add(mesh08);
mesh08.position.set(8,18,0);
mesh08.rotation.set(1.58,0,0);

var deco3 = new THREE.CylinderGeometry(1,1,17,50);
var mesh09 = new THREE.Mesh(deco3,material4);
//scene.add(mesh09);
mesh09.position.set(0,15,16);
mesh09.rotation.set(0,0,1.58);
mesh09.castShadow = true;

////Decoracion bolitas
var boli1 = new THREE.SphereGeometry(2.5, 50, 50);
var mesh10= new THREE.Mesh(boli1,material3);
//scene.add(mesh10);
mesh10.position.set(-8,19,-15);
mesh10.castShadow = true;

var mesh11= new THREE.Mesh(boli1,material3);
//scene.add(mesh11);
mesh11.position.set(8,19,-15);
mesh11.castShadow = true;

///Soporte del trineo
var sopo1 = new THREE.BoxGeometry(1,1,34);
var material5 = new THREE.MeshLambertMaterial({
    color:0x757575, 
})
var mesh12 = new THREE.Mesh(sopo1,material5);
//scene.add(mesh12);
mesh12.position.set(-8,8,0);
mesh12.castShadow = true;

var mesh13 = new THREE.Mesh(sopo1,material5);
//scene.add(mesh13);
mesh13.position.set(8,8,0);
mesh13.castShadow = true;

var sopo2 = new THREE.BoxGeometry(1,1,1);
var mesh14 = new THREE.Mesh(sopo2,material5);
//scene.add(mesh14);
mesh14.position.set(-8,9,10);
mesh14.castShadow = true;

var mesh15 = new THREE.Mesh(sopo2,material5);
//scene.add(mesh15);
mesh15.position.set(-8,9,-10);
mesh15.castShadow = true;

var mesh15 = new THREE.Mesh(sopo2,material5);
//scene.add(mesh15);
mesh15.position.set(8,9,10);

var mesh16 = new THREE.Mesh(sopo2,material5);
//scene.add(mesh16);
mesh16.position.set(8,9,-10);
mesh16.castShadow = true;

////Bolsa de regalo
var bolsa1 = new THREE.SphereGeometry(8, 50, 50);
var material6 = new THREE.MeshLambertMaterial({
    color:0x0A0C4F, 
})
var mesh17 = new THREE.Mesh(bolsa1,material6);
//scene.add(mesh17);
mesh17.position.set(0,17.5,-6.2);
mesh17.castShadow = true;

var bolsa2 = new THREE.CylinderGeometry(7, 5, 2, 50);
var material7 = new THREE.MeshLambertMaterial({
    color:0x080936, 
})
var mesh18 = new THREE.Mesh(bolsa2,material7);
//scene.add(mesh18);
mesh18.position.set(0,25,-6.2);
mesh18.castShadow = true;

////Deco Bolsa
var bolsa3 = new THREE.CylinderGeometry(5, 5, .5, 50);
var material7 = new THREE.MeshLambertMaterial({
    color:0x080936, 
})
var mesh19 = new THREE.Mesh(bolsa3,material4);
//scene.add(mesh19);
mesh19.position.set(0,24,-6.2);
mesh19.castShadow = true;

var mono = new THREE.SphereGeometry(1, 50, 50);
var mesh20 = new THREE.Mesh(mono,material4);
//scene.add(mesh20);
mesh20.position.set(.5,24,-.5);
mesh20.castShadow = true;

var mesh21 = new THREE.Mesh(mono,material4);
//scene.add(mesh21);
mesh21.position.set(-.5,24,-.5);
mesh21.castShadow = true;

  const ESC17 = new THREE.Group();
ESC17.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21);
ESC17.position.set(x,y,z);

return ESC17;
}