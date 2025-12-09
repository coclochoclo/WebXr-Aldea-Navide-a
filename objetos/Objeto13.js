import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

////////////colores
var verde = new THREE.MeshLambertMaterial ({color:0x207514})
var verde1 = new THREE.MeshLambertMaterial ({color:0x207514, side: THREE.DoubleSide})
var rojo = new THREE.MeshLambertMaterial ({color:0xA70909,})
var blanco = new THREE.MeshLambertMaterial ({color:0xffffff,})
var dorado = new THREE.MeshLambertMaterial ({color:0xFFB805})

// Espacio para colocar los objetos

var geometry01 = new THREE.CylinderGeometry(20, 23, 3.5, 36, 1);
var mesh01 = new THREE.Mesh(geometry01,rojo);
//scene.add(mesh01);
mesh01.position.set(0,1,0);

var geometry02 = new THREE.CylinderGeometry(19, 20, 2,60, 1);
var mesh02 = new THREE.Mesh(geometry02,verde);
//scene.add(mesh02);
mesh02.position.set(0,3.8,0);

var geometry03= new THREE.CylinderGeometry(5, 5, 20, 36, 1);
var mesh03 = new THREE.Mesh(geometry03,blanco);
//scene.add(mesh03);
mesh03.position.set(0,15,0);

var geometry04= new THREE.CylinderGeometry(16, 16, 1, 36, 1);
var mesh04 = new THREE.Mesh(geometry04,blanco);
//scene.add(mesh04);
mesh04.position.set(0,23,0);

var geometry05= new THREE.CylinderGeometry(.5, .5, 20, 36, 1);
var mesh05 = new THREE.Mesh(geometry05,dorado);
//scene.add(mesh05);
mesh05.position.set(13,13,0);

var geometry06= new THREE.CylinderGeometry(.5, .5, 20, 36, 1);
var mesh06 = new THREE.Mesh(geometry06,dorado);
//scene.add(mesh06);
mesh06.position.set(-13,13,0);

var geometry07= new THREE.CylinderGeometry(.5, .5, 20, 36, 1);
var mesh07 = new THREE.Mesh(geometry07,dorado);
//scene.add(mesh07);
mesh07.position.set(0,13,-13);

var geometry08= new THREE.CylinderGeometry(.5, .5, 20, 36, 1);
var mesh08 = new THREE.Mesh(geometry08,dorado);
//scene.add(mesh08);
mesh08.position.set(0,13,13);

var geometry09 = new THREE.CylinderGeometry(.5, 20, 15, 36, 1);
var mesh09 = new THREE.Mesh(geometry09,rojo);
//scene.add(mesh09);
mesh09.position.set(0,31,0);

/////////circulos verde1s
var geometry10 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh10 = new THREE.Mesh(geometry10,verde1);
//scene.add(mesh10);
mesh10.position.set(0,24,20);

var geometry11 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh11 = new THREE.Mesh(geometry11,verde1);
//scene.add(mesh11);
mesh11.position.set(9,24,18);
mesh11.rotation.set(0,.5,0);

var geometry12 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh12 = new THREE.Mesh(geometry12,verde1);
//scene.add(mesh12);
mesh12.position.set(-9,24,18);
mesh12.rotation.set(0,-.5,0);

var geometry13 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh13 = new THREE.Mesh(geometry13,verde1);
//scene.add(mesh13);
mesh13.position.set(-16,24,12.5);
mesh13.rotation.set(0,-.85,0);

var geometry14 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh14 = new THREE.Mesh(geometry14,verde1);
//scene.add(mesh14);
mesh14.position.set(16,24,12.5);
mesh14.rotation.set(0,.85,0);

var geometry15 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh15 = new THREE.Mesh(geometry15,verde1);
//scene.add(mesh15);
mesh15.position.set(0,24,-20);
mesh15.rotation.set(0,0,0);

var geometry16 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh16 = new THREE.Mesh(geometry16,verde1);
//scene.add(mesh16);
mesh16.position.set(9,24,-18);
mesh16.rotation.set(0,-.5,0);

var geometry17 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh17 = new THREE.Mesh(geometry17,verde1);
//scene.add(mesh17);
mesh17.position.set(-9,24,-18);
mesh17.rotation.set(0,.5,0);

var geometry18 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh18 = new THREE.Mesh(geometry18,verde1);
//scene.add(mesh18);
mesh18.position.set(16,24,-12.5);
mesh18.rotation.set(0,-.85,0);

var geometry19 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh19 = new THREE.Mesh(geometry19,verde1);
//scene.add(mesh19);
mesh19.position.set(-16,24,-12.5);
mesh19.rotation.set(0,.85,0);

var geometry21 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh21 = new THREE.Mesh(geometry21,verde1);
//scene.add(mesh21);
mesh21.position.set(-20,24,3.9);
mesh21.rotation.set(0,-1.3,0);

var geometry22 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh22 = new THREE.Mesh(geometry22,verde1);
//scene.add(mesh22);
mesh22.position.set(-20,24,-3.9);
mesh22.rotation.set(0,1.5,0);

var geometry23 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh23 = new THREE.Mesh(geometry21,verde1);
//scene.add(mesh23);
mesh23.position.set(20,24,3.9);
mesh23.rotation.set(0,1.3,0);

var geometry24 = new THREE.CircleGeometry(4, 32, 0, -3.14);
var mesh24 = new THREE.Mesh(geometry24,verde1);
//scene.add(mesh24);
mesh24.position.set(20,24,-3.9);
mesh24.rotation.set(0,-1.5,0);

var geometry20 = new THREE.CircleGeometry(15, 32);
var mesh20 = new THREE.Mesh(geometry20,blanco);
//scene.add(mesh20);
mesh20.position.set(0,4.9,0);
mesh20.rotation.set(1.5707,0,0);


////////////luces

var pl01 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl01.position.set(12,21.5,3);
//scene.add(pl01);
var helper01 = new THREE.PointLightHelper(pl01);
//scene.add(helper01);

var pl02 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl02.position.set(12,21.5,-3);
//scene.add(pl02);
var helper02 = new THREE.PointLightHelper(pl02);
//scene.add(helper02);

var pl03 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl03.position.set(-12,21.5,3);
//scene.add(pl03);
var helper03 = new THREE.PointLightHelper(pl03);
//scene.add(helper03);

var pl04 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl04.position.set(-12,21.5,-3);
//scene.add(pl04);
var helper04 = new THREE.PointLightHelper(pl04);
//scene.add(helper04);

var pl05 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl05.position.set(3,21.5,12);
//scene.add(pl05);
var helper05 = new THREE.PointLightHelper(pl05);
//scene.add(helper05);

var pl06 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl06.position.set(-3,21.5,12);
//scene.add(pl06);
var helper06 = new THREE.PointLightHelper(pl06);
//scene.add(helper06);

var pl07 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl07.position.set(3,21.5,-12);
//scene.add(pl07);
var helper07 = new THREE.PointLightHelper(pl07);
//scene.add(helper07);

var pl08 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl08.position.set(-3,21.5,-12);
//scene.add(pl08);
var helper08 = new THREE.PointLightHelper(pl08);
//scene.add(helper08);

var pl09 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl09.position.set(12,6,3);
//scene.add(pl09);
var helper09 = new THREE.PointLightHelper(pl09);
//scene.add(helper09);

var pl10 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl10.position.set(12,6,-3);
//scene.add(pl10);
var helper10 = new THREE.PointLightHelper(pl10);
//scene.add(helper10);

var pl11 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl11.position.set(-12,6,3);
//scene.add(pl11);
var helper11 = new THREE.PointLightHelper(pl11);
//scene.add(helper11);

var pl12 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl12.position.set(-12,6,-3);
//scene.add(pl12);
var helper12 = new THREE.PointLightHelper(pl12);
//scene.add(helper12);

var pl13 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl13.position.set(3,6,12);
//scene.add(pl13);
var helper13 = new THREE.PointLightHelper(pl13);
//scene.add(helper13);

var pl14 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl14.position.set(-3,6,12);
//scene.add(pl14);
var helper14 = new THREE.PointLightHelper(pl14);
//scene.add(helper14);

var pl15 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl15.position.set(3,6,-12);
//scene.add(pl15);
var helper15 = new THREE.PointLightHelper(pl15);
//scene.add(helper15);

var pl16 = new THREE.PointLight(0xFDC949,2,20,0.8);
pl16.position.set(-3,6,-12);
//scene.add(pl16);
var helper16 = new THREE.PointLightHelper(pl16);
//scene.add(helper16);

 const ESC13 = new THREE.Group();
ESC13.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh22, mesh23, mesh24, pl01, pl02, pl03, pl04, pl05, pl06, pl07, pl08, pl09, pl10, pl11, pl12, pl13, pl14, pl15, pl16);
ESC13.position.set(x,y,z);

return ESC13;
}