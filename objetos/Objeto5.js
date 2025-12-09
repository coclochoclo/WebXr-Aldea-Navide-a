import * as THREE from "../js/three.module.js";

export default function E01({x,y,z}){


var verde = new THREE.MeshLambertMaterial({color:0x08520E, side: THREE.DoubleSide})
var cafe= new THREE.MeshLambertMaterial({color:0x382503, side: THREE.DoubleSide})
var morado = new THREE.MeshLambertMaterial ({color:0x9A1BD1, side: THREE.DoubleSide,
    transparent: true, opacity: 0.5})
var azul = new THREE.MeshLambertMaterial ({color:0x1B73D1, side: THREE.DoubleSide,
    transparent: true, opacity: 0.5})
var amarillo = new THREE.MeshLambertMaterial ({color:0xEFC617, side: THREE.DoubleSide,
    transparent: true, opacity: 0.5})
var rojo = new THREE.MeshLambertMaterial ({color:0xEF4217, side: THREE.DoubleSide,
    transparent: true, opacity: 0.5})
var rosa = new THREE.MeshLambertMaterial ({color:0xEF176A, side: THREE.DoubleSide,
    transparent: true, opacity: 0.5})

   //hoja
var hoja = new THREE.CylinderGeometry(0, 3, 6, 8);
var mesh01= new THREE.Mesh(hoja,verde);
//scene.add(mesh01);
mesh01.position.set(0,12,4);
mesh01.castShadow = true;

var hoja2 = new THREE.CylinderGeometry(0, 4, 6, 8);
var mesh02= new THREE.Mesh(hoja2,verde);
//scene.add(mesh02);
mesh02.position.set(0,9,4);
mesh02.castShadow = true;

var hoja3 = new THREE.CylinderGeometry(0, 5, 6, 8);
var mesh03= new THREE.Mesh(hoja3,verde);
//scene.add(mesh03);
mesh03.position.set(0,6,4);
mesh03.castShadow = true;


//tronco
var tronco = new THREE.CylinderGeometry(1, 1.5, 5, 50);
var mesh04= new THREE.Mesh(tronco,cafe);
//scene.add(mesh04);
mesh04.position.set(0,2.5,4);

////esferas

var geometry05 = new THREE.SphereGeometry(1, 32, 32);
var mesh05 = new THREE.Mesh(geometry05,morado);
//scene.add(mesh05);
mesh05.position.set(0,5,0);
mesh05.scale.set(.5,.5,.5);

var geometry06 = new THREE.SphereGeometry(1, 32, 32);
var mesh06 = new THREE.Mesh(geometry06,azul);
//scene.add(mesh06);
mesh06.position.set(0,10,7);
mesh06.scale.set(.5,.5,.5);

var geometry07 = new THREE.SphereGeometry(1, 32, 32);
var mesh07 = new THREE.Mesh(geometry07,amarillo);
//scene.add(mesh07);
mesh07.position.set(3,8,2);
mesh07.scale.set(.5,.5,.5);

var geometry08 = new THREE.SphereGeometry(1, 32, 32);
var mesh08 = new THREE.Mesh(geometry08,rojo);
//scene.add(mesh08);
mesh08.position.set(-2.5,4.5,7.2);
mesh08.scale.set(.5,.5,.5);

var geometry09 = new THREE.SphereGeometry(1, 32, 32);
var mesh09 = new THREE.Mesh(geometry09,rosa);
//scene.add(mesh09);
mesh09.position.set(-3.8,7,3.5);
mesh09.scale.set(.5,.5,.5);

var geometry10 = new THREE.SphereGeometry(1, 32, 32);
var mesh10 = new THREE.Mesh(geometry10,morado);
//scene.add(mesh09);
mesh10.position.set(3,7,6.5);
mesh10.scale.set(.5,.5,.5);

////////luces

var pl01 = new THREE.PointLight(0x9A1BD1,8,20,0.8);
pl01.position.set(0,5,0);
//scene.add(pl01);
var helper01 = new THREE.PointLightHelper(pl01);
//scene.add(helper01);

var pl02 = new THREE.PointLight(0x1B73D1,8,20,0.8);
pl02.position.set(0,10,7);
//scene.add(pl02);
var helper02 = new THREE.PointLightHelper(pl02);
//scene.add(helper02);

var pl03 = new THREE.PointLight(0xFDC949,8,20,0.8);
pl03.position.set(3,8,2);
//scene.add(pl03);
var helper03 = new THREE.PointLightHelper(pl03);
//scene.add(helper03);

var pl04 = new THREE.PointLight(0xEF4217,8,20,0.8);
pl04.position.set(-2.5,4.5,7.2);
//scene.add(pl04);
var helper04 = new THREE.PointLightHelper(pl04);
//scene.add(helper04);

var pl05 = new THREE.PointLight(0xEF176A,2,20,0.8);
pl05.position.set(-3.8,7,3.5);
//scene.add(pl05);
var helper05 = new THREE.PointLightHelper(pl05);
//scene.add(helper05);

var pl06 = new THREE.PointLight(0x9A1BD1,8,20,0.8);
pl06.position.set(3,7,6.5);
//scene.add(pl06);
var helper06 = new THREE.PointLightHelper(pl06);
//scene.add(helper06);

var pl07 = new THREE.PointLight(0xFDC949,8,20,0.5);
pl07.position.set(0.5,10,1.5);
//scene.add(pl07);
var helper07 = new THREE.PointLightHelper(pl07);
//scene.add(helper07);


    const ESC05 = new THREE.Group();
ESC05.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, pl01, pl02, pl03, pl04, pl05, pl06, pl07);
ESC05.position.set(x,y,z);

return ESC05;
}