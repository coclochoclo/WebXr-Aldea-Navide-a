import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

////////////colores
var verde = new THREE.MeshLambertMaterial ({color:0x207514 })
var rojo = new THREE.MeshLambertMaterial ({color:0xA70909 })
var blanco = new THREE.MeshLambertMaterial ({color:0xffffff })
var dorado = new THREE.MeshLambertMaterial ({color:0xFFB805,
    transparent: true, opacity: 0.5
})
var texture1 = new THREE.TextureLoader().load("./assets/caramelo.jpg");
var caramelo = new THREE.MeshLambertMaterial({map:texture1});


// Espacio para colocar los objetos

var geometry01 = new THREE.CylinderGeometry(1.2, 1.2, 30, 36, 1);
var mesh01 = new THREE.Mesh(geometry01,caramelo);
//scene.add(mesh01);
mesh01.position.set(0,15,0);
mesh01.castShadow = true;

var geometry02 = new THREE.SphereGeometry(2, 32, 32);
var mesh02 = new THREE.Mesh(geometry02,verde);
//scene.add(mesh02);
mesh02.position.set(0,29,0);
mesh02.scale.set(.8,1.1,1);
mesh02.castShadow = true;

var geometry03 = new THREE.SphereGeometry(2, 32, 32);
var mesh03 = new THREE.Mesh(geometry03,dorado);
//scene.add(mesh03);
mesh03.position.set(0,32,0);
mesh03.castShadow = true;

var geometry04 = new THREE.BoxGeometry(8, 1, 1);
var mesh04 = new THREE.Mesh(geometry04,verde);
//scene.add(mesh04);
mesh04.position.set(0,29,0);
mesh04.castShadow = true;

var geometry05 = new THREE.BoxGeometry(1, 1, 8);
var mesh05 = new THREE.Mesh(geometry05,verde);
//scene.add(mesh05);
mesh05.position.set(0,29,0);
mesh05.castShadow = true;

var geometry06 = new THREE.SphereGeometry(3, 32, 32);
var mesh06 = new THREE.Mesh(geometry06,blanco);
//scene.add(mesh06);
mesh06.position.set(0,29,5);
mesh06.scale.set(.5,.5,.5);
mesh06.castShadow = true;

var geometry07 = new THREE.SphereGeometry(3, 32, 32);
var mesh07 = new THREE.Mesh(geometry07,blanco);
//scene.add(mesh07);
mesh07.position.set(0,29,-5);
mesh07.scale.set(.5,.5,.5);
mesh07.castShadow = true;

var geometry08 = new THREE.SphereGeometry(3, 32, 32);
var mesh08 = new THREE.Mesh(geometry08,blanco);
//scene.add(mesh08);
mesh08.position.set(5,29,0);
mesh08.scale.set(.5,.5,.5);
mesh08.castShadow = true;

var geometry09= new THREE.SphereGeometry(3, 32, 32);
var mesh09 = new THREE.Mesh(geometry09,blanco);
//scene.add(mesh09);
mesh09.position.set(-5,29,0);
mesh09.scale.set(.5,.5,.5);
mesh09.castShadow = true;

var geometry10 = new THREE.TorusGeometry(11.8,2.7,18,40,2.5);
var mesh10 = new THREE.Mesh(geometry10,rojo);
//scene.add(mesh10);
mesh10.position.set(3.5,25.7,0);
mesh10.scale.set(.2,.2,.2);
mesh10.rotation.set(0,0,1);
mesh10.castShadow = true;

var geometry11 = new THREE.TorusGeometry(11.8,2.7,18,40,2.5);
var mesh11 = new THREE.Mesh(geometry11,rojo);
//scene.add(mesh11);
mesh11.position.set(-3.5,25.7,0);
mesh11.scale.set(.2,.2,.2);
mesh11.rotation.set(0,0,-.5);
mesh11.castShadow = true;

var geometry12 = new THREE.TorusGeometry(11.8,2.7,18,40,2.5);
var mesh12 = new THREE.Mesh(geometry12,rojo);
//scene.add(mesh12);
mesh12.position.set(0,25.6,-3.5);
mesh12.scale.set(.2,.2,.2);
mesh12.rotation.set(0,1.7,1);
mesh12.castShadow = true;

var geometry13 = new THREE.TorusGeometry(11.8,2.7,18,40,2.5);
var mesh13 = new THREE.Mesh(geometry13,rojo);
//scene.add(mesh13);
mesh13.position.set(0,25.6,3.5);
mesh13.scale.set(.2,.2,.2);
mesh13.rotation.set(0,-1.7,1);
mesh13.castShadow = true;

var geometry14 = new THREE.CylinderGeometry(2, 1.5, 1.5, 36, 1);
var mesh14 = new THREE.Mesh(geometry14,verde);
//scene.add(mesh14);
mesh14.position.set(0,25,0);
mesh14.castShadow = true;

var geometry15 = new THREE.CylinderGeometry(2, 3, 3, 36, 1);
var mesh15 = new THREE.Mesh(geometry15,verde);
//scene.add(mesh15);
mesh15.position.set(0,0,0);
mesh15.castShadow = true;

var geometry16 = new THREE.CylinderGeometry(2.5, 2.5, .5, 36, 1);
var mesh16 = new THREE.Mesh(geometry16,verde);
//scene.add(mesh16);
mesh16.position.set(0,25,0);
mesh16.castShadow = true;

var pl01 = new THREE.PointLight(0xF9EDBF,10,20,0.2);
pl01.position.set(0,35,0);
//scene.add(pl01);
var helper01 = new THREE.PointLightHelper(pl01);
//scene.add(helper01);


 const ESC14 = new THREE.Group();
ESC14.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, pl01);
ESC14.position.set(x,y,z);

return ESC14;
}