import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

var geometry01 = new THREE.CylinderGeometry(4,2.8,7,4);
var material01 = new THREE.MeshLambertMaterial ({
    color:0xFA1D1D, 
})

var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(0,5,0);
mesh01.rotation.set(0,.8,0);
mesh01.castShadow = true;

var geometry02 = new THREE.CylinderGeometry(5, 4.2, 1.5, 4);
var material02 = new THREE.MeshLambertMaterial ({
    color:0xFA1D1D, 
})

var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,8,0);
mesh02.rotation.set(0,0.8,0);
mesh02.castShadow = true;


/// listones
var geometry03 = new THREE.PlaneGeometry(1,7.3);
var material03 = new THREE.MeshLambertMaterial ({
    color:0x1DFAD2, 
})

var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,8.77,0);
mesh03.rotation.set(1.57,0,0);
mesh03.castShadow = true;

var geometry04 = new THREE.PlaneGeometry(1,7.3);
var mesh04 = new THREE.Mesh(geometry04,material03);
//scene.add(mesh04);
mesh04.position.set(0,8.77,0);
mesh04.rotation.set(1.57,0,1.57);
mesh04.castShadow = true;

var geometry05 = new THREE.PlaneGeometry(1,7.5);
var mesh05 = new THREE.Mesh(geometry05,material03);
//scene.add(mesh05);
mesh05.position.set(0,5.1,2.8);
mesh05.rotation.set(0.2,0,0);
mesh05.castShadow = true;

var geometry06 = new THREE.BoxGeometry(.11,7.5,1);
var mesh06 = new THREE.Mesh(geometry06,material03);
//scene.add(mesh06);
mesh06.position.set(2.8,5.1,0);
mesh06.rotation.set(0,0,-0.2);
mesh06.castShadow = true;

var geometry08 = new THREE.BoxGeometry(.11,7.5,1);
var mesh08 = new THREE.Mesh(geometry08,material03);
//scene.add(mesh08);
mesh08.position.set(-2.8,5.1,0);
mesh08.rotation.set(0,0,0.2);
mesh08.castShadow = true;

var geometry07 = new THREE.PlaneGeometry(1,7.5);
var mesh07 = new THREE.Mesh(geometry07,material03);
//scene.add(mesh07);
mesh07.position.set(0,5.1,-2.8);
mesh07.rotation.set(-0.2,0,0);
mesh07.castShadow = true;

var geometry09 = new THREE.PlaneGeometry(1,4.1);
var mesh09 = new THREE.Mesh(geometry09,material03);
//scene.add(mesh09);
mesh09.position.set(0,1.47,0);
mesh09.rotation.set(1.57,0,0);
mesh09.castShadow = true;

var geometry10 = new THREE.PlaneGeometry(1,4.1);
var mesh10 = new THREE.Mesh(geometry10,material03);
//scene.add(mesh10);
mesh10.position.set(0,1.47,0);
mesh10.rotation.set(1.57,0,1.57);
mesh10.castShadow = true;
mesh10.castShadow = true;


/////moño

var geometry11 = new THREE.TorusKnotGeometry(9,2,80,12,2,2);
var material11 = new THREE.MeshLambertMaterial ({
color:0x1DFAD2, 
})
var mesh11 = new THREE.Mesh(geometry11,material11);
//scene.add(mesh11);
mesh11.position.set(2.5,10,0);
mesh11.scale.set(.18,.18,.18);
mesh11.rotation.set(1.57,0,1.57);
mesh11.castShadow = true;

var geometry12 = new THREE.TorusKnotGeometry(9,2,80,12,2,2);
var mesh12 = new THREE.Mesh(geometry12,material11);
//scene.add(mesh12);
mesh12.position.set(-2.5,10,0);
mesh12.scale.set(.18,.18,.18);
mesh12.rotation.set(1.57,0,-1.57);
mesh12.castShadow = true;

var geometry13 = new THREE.SphereGeometry(1, 32, 32);
var mesh13 = new THREE.Mesh(geometry13,material11);
//scene.add(mesh13);
mesh13.position.set(0,9,0);
mesh13.castShadow = true;

const ESC21 = new THREE.Group();
ESC21.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13);
ESC21.position.set(x,y,z);

return ESC21;
}