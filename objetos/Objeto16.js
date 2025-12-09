import * as THREE from "../js/three.module.js";

export default function E01({x,y,z}){

// Espacio para colocar los objetos
//Hojitas
var hojita = new THREE.CylinderGeometry(0, 9, 15, 7);
var material1 = new THREE.MeshLambertMaterial({
    color:0x08520E, side: THREE.DoubleSide,
})
var mesh01= new THREE.Mesh(hojita,material1);
//scene.add(mesh01);
mesh01.position.set(0,30,4);

var hojita2 = new THREE.CylinderGeometry(0, 11, 15, 7);
var mesh02= new THREE.Mesh(hojita2,material1);
//scene.add(mesh02);
mesh02.position.set(0,25,4);

var hojita3 = new THREE.CylinderGeometry(0, 13, 15, 7);
var mesh03= new THREE.Mesh(hojita3,material1);
//scene.add(mesh03);
mesh03.position.set(0,20,4);

var hojita4 = new THREE.CylinderGeometry(0, 15, 15, 7);
var mesh04= new THREE.Mesh(hojita4,material1);
//scene.add(mesh04);
mesh04.position.set(0,15,4);

//Tronco
var tronco = new THREE.CylinderGeometry(4, 6.5, 6, 50);
var material2= new THREE.MeshLambertMaterial({
    color:0x382503, side: THREE.DoubleSide,
})
var mesh05= new THREE.Mesh(tronco,material2);
//scene.add(mesh05);
mesh05.position.set(0,5,4);

////Esferitas
var esfera01 = new THREE.SphereGeometry(1, 32, 32);
var material3 = new THREE.MeshLambertMaterial ({
    color:0x9A1BD1, side: THREE.DoubleSide,
})
var mesh06 = new THREE.Mesh(esfera01,material3);
//scene.add(mesh06);
mesh06.position.set(7,21,-1);
mesh06.scale.set(1.5,1.5,1.5);
mesh06.castShadow = true;

var esfera02 = new THREE.SphereGeometry(1, 32, 32);
var material4 = new THREE.MeshLambertMaterial ({
    color:0x1B73D1, side: THREE.DoubleSide,
})
var mesh07 = new THREE.Mesh(esfera02,material4);
//scene.add(mesh07);
mesh07.position.set(-7,19,-2);
mesh07.scale.set(1.5,1.5,1.5);
mesh07.castShadow = true;

var esfera03 = new THREE.SphereGeometry(1, 32, 32);
var material5 = new THREE.MeshLambertMaterial ({
    color:0xEFC617, side: THREE.DoubleSide,
})
var mesh08 = new THREE.Mesh(esfera03,material5);
//scene.add(mesh08);
mesh08.position.set(-6,20.5,10);
mesh08.scale.set(1.5,1.5,1.5);
mesh08.castShadow = true;

var esfera04 = new THREE.SphereGeometry(1, 32, 32);
var material6 = new THREE.MeshLambertMaterial ({
    color:0x011578, side: THREE.DoubleSide,
})
var mesh09 = new THREE.Mesh(esfera04,material6);
//scene.add(mesh09);
mesh09.position.set(5,19.5,11);
mesh09.scale.set(1.5,1.5,1.5);
mesh09.castShadow = true;

var esfera05 = new THREE.SphereGeometry(1, 32, 32);
var material7 = new THREE.MeshLambertMaterial ({
    color:0x780101, side: THREE.DoubleSide,
})
var mesh10 = new THREE.Mesh(esfera05,material7);
//scene.add(mesh10);
mesh10.position.set(-1,15.2,15);
mesh10.scale.set(1.5,1.5,1.5);
mesh10.castShadow = true;

var esfera06 = new THREE.SphereGeometry(1, 32, 32);
var material8 = new THREE.MeshLambertMaterial ({
    color:0x414700, side: THREE.DoubleSide,
})
var mesh11 = new THREE.Mesh(esfera06,material6);
//scene.add(mesh11);
mesh11.position.set(-1,15.2,-6);
mesh11.scale.set(1.5,1.5,1.5);
mesh11.castShadow = true;

var esfera07 = new THREE.SphereGeometry(1, 32, 32);
var mesh12 = new THREE.Mesh(esfera07,material3);
//scene.add(mesh12);
mesh12.position.set(-10,15.2,4);
mesh12.scale.set(1.5,1.5,1.5);
mesh12.castShadow = true;

var esfera08 = new THREE.SphereGeometry(1, 32, 32);
var mesh13 = new THREE.Mesh(esfera08,material4);
//scene.add(mesh13);
mesh13.position.set(10,15.2,4);
mesh13.scale.set(1.5,1.5,1.5);
mesh13.castShadow = true;

var esfera09 = new THREE.SphereGeometry(1, 32, 32);
var mesh14 = new THREE.Mesh(esfera09,material5);
//scene.add(mesh14);
mesh14.position.set(9,10,-4);
mesh14.scale.set(1.5,1.5,1.5);

var esfera10 = new THREE.SphereGeometry(1, 32, 32);
var mesh15 = new THREE.Mesh(esfera10,material7);
//scene.add(mesh15);
mesh15.position.set(-9,9.5,-4);
mesh15.scale.set(1.5,1.5,1.5);

var esfera11 = new THREE.SphereGeometry(1, 32, 32);
var mesh16 = new THREE.Mesh(esfera11,material4);
//scene.add(mesh16);
mesh16.position.set(-9.5,10,12);
mesh16.scale.set(1.5,1.5,1.5);

var esfera12 = new THREE.SphereGeometry(1, 32, 32);
var mesh17 = new THREE.Mesh(esfera12,material3);
//scene.add(mesh17);
mesh17.position.set(6,10,14);
mesh17.scale.set(1.5,1.5,1.5);

var esfera13 = new THREE.SphereGeometry(1, 32, 32);
var mesh18 = new THREE.Mesh(esfera13,material7);
//scene.add(mesh18);
mesh18.position.set(0,26,10.5);
mesh18.scale.set(1.5,1.5,1.5);

var esfera19 = new THREE.SphereGeometry(1, 32, 32);
var mesh19 = new THREE.Mesh(esfera19,material5);
//scene.add(mesh19);
mesh19.position.set(-1,26,-2.5);
mesh19.scale.set(1.5,1.5,1.5);

var esfera20 = new THREE.SphereGeometry(1, 32, 32);
var mesh20 = new THREE.Mesh(esfera20,material3);
//scene.add(mesh20);
mesh20.position.set(-5.5,28,4);
mesh20.scale.set(1.5,1.5,1.5);

var esfera21 = new THREE.SphereGeometry(1, 32, 32);
var mesh21 = new THREE.Mesh(esfera21,material4);
//scene.add(mesh21);
mesh21.position.set(5.5,28,4);
mesh21.scale.set(1.5,1.5,1.5);

//Estrella
var estrella = new THREE.TorusKnotGeometry(2,.5,30,10,2,9);
var material9 = new THREE.MeshLambertMaterial({
    color:0xFFFF00, side: THREE.DoubleSide,
})
var mesh22 = new THREE.Mesh(estrella,material9);
//scene.add(mesh22);
mesh22.position.set(0,37,4.3);

var mesh23 = new THREE.Mesh(estrella,material9);
//scene.add(mesh23);
mesh23.position.set(0,37,4.3);
mesh23.rotation.set(0,1.5,1);

////////luces
var luz01 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz01.position.set(12,16,4);
//scene.add(luz01);
var helper01 = new THREE.PointLightHelper(luz01);
//scene.add(helper01);

var luz02 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz02.position.set(-12,16,4);
//scene.add(luz02);
var helper02 = new THREE.PointLightHelper(luz02);
//scene.add(helper02);

var luz03 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz03.position.set(8.6,21,-2.3);
//scene.add(luz03);
var helper03 = new THREE.PointLightHelper(luz03);
//scene.add(helper03);

var luz04 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz04.position.set(-8.4,19.3,-3.5);
//scene.add(luz04);
var helper04 = new THREE.PointLightHelper(luz04);
//scene.add(helper04);

var luz05 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz05.position.set(-7,21,12);
//scene.add(luz05);
var helper05 = new THREE.PointLightHelper(luz05);
//scene.add(helper05);

var luz06 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz06.position.set(6,20,13);
//scene.add(luz06);
var helper06 = new THREE.PointLightHelper(luz06);
//scene.add(helper06);

var luz07 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz07.position.set(-1.3,15.5,17.3);
//scene.add(luz07);
var helper07 = new THREE.PointLightHelper(luz07);
//scene.add(helper07);

var luz08 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz08.position.set(-1.3,15.5,-8);
//scene.add(luz08);
var helper08 = new THREE.PointLightHelper(luz08);
//scene.add(helper08);

var luz09 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz09.position.set(0,26.3,12.7);
//scene.add(luz09);
var helper09 = new THREE.PointLightHelper(luz09);
//scene.add(helper09);

var luz10 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz10.position.set(-1,26.3,-4.7);
//scene.add(luz10);
var helper10 = new THREE.PointLightHelper(luz10);
//scene.add(helper10);

var luz11 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz11.position.set(-7.8,28.3,4);
//scene.add(luz11);
var helper11 = new THREE.PointLightHelper(luz11);
//scene.add(helper11);

var luz12 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz12.position.set(7.8,28.3,4);
//scene.add(luz12);
var helper12 = new THREE.PointLightHelper(luz12);
//scene.add(helper12);

var luz13 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz13.position.set(7,10.5,16);
//scene.add(luz13);
var helper13 = new THREE.PointLightHelper(luz13);
//scene.add(helper13);

var luz14 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz14.position.set(-11.5,10.7,13.3);
//scene.add(luz14);
var helper14 = new THREE.PointLightHelper(luz14);
//scene.add(helper14);

var luz15 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz15.position.set(-15.7,10,-5.3);
//scene.add(luz15);
var helper15 = new THREE.PointLightHelper(luz15);
//scene.add(helper15);

var luz16 = new THREE.PointLight(0xFCFFCC,15,5,1);
luz16.position.set(15.7,10.7,-5.3);
//scene.add(luz16);
var helper16 = new THREE.PointLightHelper(luz16);
//scene.add(helper16);

var luz17 = new THREE.PointLight(0xFCFFCC,15,10,1);
luz17.position.set(0,38,4);
//scene.add(luz17);
var helper17 = new THREE.PointLightHelper(luz17);
//scene.add(helper17);

  const ESC16 = new THREE.Group();
ESC16.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh22, mesh23, luz01, luz02, luz03, luz04, luz05, luz06, luz07, luz08, luz09, luz10, luz11, luz12, luz13, luz14, luz15, luz16, luz17);
ESC16.position.set(x,y,z);

return ESC16;
}