import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

//Caja
var cajita = new THREE.BoxGeometry(6,3,3.5);
var material05 = new THREE.MeshLambertMaterial ({
    color:0xDB3923, side: THREE.DoubleSide
})

var mesh01 = new THREE.Mesh(cajita,material05);
//scene.add(mesh01);
mesh01.position.set(0,1.5,0);
mesh01.castShadow = true;

/// cilindros

var geometry02 = new THREE.CylinderGeometry(.6, .6, 1, 32);
var material02 = new THREE.MeshLambertMaterial ({
    color:0xDB3923, side: THREE.DoubleSide
})

var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,3,0);
mesh02.castShadow = true;

var geometry03 = new THREE.CylinderGeometry(.6, .6, 1, 32);
var mesh03 = new THREE.Mesh(geometry03,material02);
//scene.add(mesh03);
mesh03.position.set(2,3,0);
mesh03.castShadow = true;

var geometry04 = new THREE.CylinderGeometry(.6, .6, 1, 32);
var mesh04 = new THREE.Mesh(geometry04,material02);
//scene.add(mesh04);
mesh04.position.set(-2,3,0);
mesh04.castShadow = true;

const ESC02 = new THREE.Group();
ESC02.add(mesh01, mesh02, mesh03, mesh04);
ESC02.position.set(x,y,z);

return ESC02;
}