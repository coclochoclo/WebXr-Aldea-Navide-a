import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

var geometry01 = new THREE.SphereGeometry(5, 32, 32);
var texture1 = new THREE.TextureLoader().load("./assets/esferaroja.jpg");
var material01 = new THREE.MeshBasicMaterial({map:texture1});

var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(0,5,0);
mesh01.castShadow = true;

var geometry02 = new THREE.CylinderGeometry(.6, .6, 1, 32);
var material02 = new THREE.MeshBasicMaterial ({
    color:0xEFC20C, side: THREE.DoubleSide
})

var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,10.4,0);
mesh02.castShadow = true;

var geometry03 = new THREE.CylinderGeometry(.7, .7, .6, 32);
var material03 = new THREE.MeshBasicMaterial ({
    color:0xEFC20C, side: THREE.DoubleSide
})

var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,10.7,0);
mesh03.castShadow = true;

var geometry04 = new THREE.TorusGeometry(8.9,4,10,14,3.14);
var material04 = new THREE.MeshBasicMaterial ({
color:0xCECECE, side: THREE.DoubleSide })

var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(0,11,0);
mesh04.scale.set(.05,.06,.05);
mesh04.castShadow = true;

const ESC03 = new THREE.Group();
ESC03.add(mesh01, mesh02, mesh03, mesh04);
ESC03.position.set(x,y,z);

return ESC03;
}