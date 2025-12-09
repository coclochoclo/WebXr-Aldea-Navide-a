import * as THREE from "../js/three.module.js";

export default function E01({x,y,z}){

// Espacio para colocar los objetos
    
//Base
var ba1 = new THREE.BoxGeometry(100,1.9,1);    
var material1 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide, 
})
var mesh01= new THREE.Mesh(ba1,material1);
//scene.add(mesh01);
mesh01.position.set(-12,2,10);

var mesh02= new THREE.Mesh(ba1,material1);
//scene.add(mesh02);
mesh02.position.set(-12,2,-10);

var ba2 = new THREE.BoxGeometry(100.2,2,.5);    
var material2 = new THREE.MeshLambertMaterial({
    color:0xBDBDBD, side: THREE.DoubleSide, 
})
var mesh03= new THREE.Mesh(ba2,material2);
//scene.add(mesh03);
mesh03.position.set(-12,2,-10);

var mesh04= new THREE.Mesh(ba2,material2);
//scene.add(mesh04);
mesh04.position.set(-12,2,10);

var ba3 = new THREE.BoxGeometry(1.2,1.5,20); 
var mesh05= new THREE.Mesh(ba3,material2);
//scene.add(mesh05);
mesh05.position.set(-12,2,0);

var mesh06= new THREE.Mesh(ba3,material2);
//scene.add(mesh06);
mesh06.position.set(0,2,0);

var mesh07= new THREE.Mesh(ba3,material2);
//scene.add(mesh07);
mesh07.position.set(-24,2,0);

var mesh08= new THREE.Mesh(ba3,material2);
//scene.add(mesh08);
mesh08.position.set(-36,2,0);

var mesh09= new THREE.Mesh(ba3,material1);
//scene.add(mesh09);
mesh09.position.set(6,2,0);

var mesh10= new THREE.Mesh(ba3,material1);
//scene.add(mesh10);
mesh10.position.set(-6,2,0);

var mesh12= new THREE.Mesh(ba3,material1);
//scene.add(mesh12);
mesh12.position.set(-18,2,0);

var mesh13= new THREE.Mesh(ba3,material1);
//scene.add(mesh13);
mesh13.position.set(-30,2,0);

var mesh14= new THREE.Mesh(ba3,material2);
//scene.add(mesh14);
mesh14.position.set(12,2,0);

var ba3 = new THREE.BoxGeometry(1.2,1.5,20); 
var mesh15= new THREE.Mesh(ba3,material2);
//scene.add(mesh15);
mesh15.position.set(-48,2,0);

var mesh16= new THREE.Mesh(ba3,material2);
//scene.add(mesh16);
mesh16.position.set(0,2,0);

var mesh17= new THREE.Mesh(ba3,material1);
//scene.add(mesh17);
mesh17.position.set(-54,2,0);

var mesh18= new THREE.Mesh(ba3,material1);
//scene.add(mesh18);
mesh18.position.set(-42,2,0);

var mesh19= new THREE.Mesh(ba3,material2);
//scene.add(mesh19);
mesh19.position.set(-60,2,0);

var mesh20= new THREE.Mesh(ba3,material1);
//scene.add(mesh20);
mesh20.position.set(18,2,0);

var mesh21= new THREE.Mesh(ba3,material2);
//scene.add(mesh21);
mesh21.position.set(24,2,0);

var mesh22= new THREE.Mesh(ba3,material1);
//scene.add(mesh22);
mesh22.position.set(30,2,0);

var mesh23= new THREE.Mesh(ba3,material2);
//scene.add(mesh23);
mesh23.position.set(36,2,0);

const ESC23 = new THREE.Group();
ESC23.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh23);
ESC23.position.set(x,y,z);

return ESC23;
}