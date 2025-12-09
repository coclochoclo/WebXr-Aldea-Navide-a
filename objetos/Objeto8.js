import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

//Base
var ba1 = new THREE.BoxGeometry(34,3,20);
var material1 = new THREE.MeshLambertMaterial({
    color:0xB5412F,
})
var mesh01= new THREE.Mesh(ba1,material1);
//scene.add(mesh01);
mesh01.position.set(-1,4,0);
                 
//Ruedas
var ru1 = new THREE.CylinderGeometry(3, 3, 2, 50);
var material2 = new THREE.MeshLambertMaterial({
    color:0x000000,
})
var mesh02= new THREE.Mesh(ru1,material2);
//scene.add(mesh02);
mesh02.position.set(-12,2,9.5);
mesh02.rotation.set(1.57,0,0);

var mesh03= new THREE.Mesh(ru1,material2);
//scene.add(mesh03);
mesh03.position.set(12,2,9.5);
mesh03.rotation.set(1.57,0,0);

var mesh04= new THREE.Mesh(ru1,material2);
//scene.add(mesh04);
mesh04.position.set(-12,2,-9.5);
mesh04.rotation.set(1.57,0,0);

var mesh05= new THREE.Mesh(ru1,material2);
//scene.add(mesh05);
mesh05.position.set(12,2,-9.5);
mesh05.rotation.set(1.57,0,0);

//Cabina
var cab1 = new THREE.BoxGeometry(15,15,20);
var material3 = new THREE.MeshLambertMaterial({
    color:0xF7EF00,
})
var mesh06= new THREE.Mesh(cab1,material3);
//scene.add(mesh06);
mesh06.position.set(-9.5,13,0);

var cab2 = new THREE.BoxGeometry(16,3,21);
var material4 = new THREE.MeshLambertMaterial({
    color:0xE0D800,
})
var mesh07= new THREE.Mesh(cab2,material4);
//scene.add(mesh07);
mesh07.position.set(-9.5,22,0);

//Churrito
const chu = new THREE.CapsuleGeometry(4, 10, 15, 50, 50);
var mesh08= new THREE.Mesh(chu,material4);
//scene.add(mesh08);
mesh08.position.set(3,9.5,0);
mesh08.rotation.set(0,0,1.57);

//Chimenea
var chi1 = new THREE.CylinderGeometry(2.5, 2.5, 5, 50);
var material5 = new THREE.MeshLambertMaterial({
    color:0x00B0E0,
})
var mesh09= new THREE.Mesh(chi1,material5);
//scene.add(mesh09);
mesh09.position.set(3,15,0);

var chi2 = new THREE.CylinderGeometry(3, 3, 2, 50);
var material6 = new THREE.MeshLambertMaterial({
    color:0x0084A8,
})
var mesh10= new THREE.Mesh(chi2,material6);
//scene.add(mesh10);
mesh10.position.set(3,18,0);

//Ventanas marco
var marc1 = new THREE.CylinderGeometry(4, 4, 2, 50);
var mesh11= new THREE.Mesh(marc1,material6);
//scene.add(mesh11);
mesh11.position.set(-10,15,9.5);
mesh11.rotation.set(1.57,0,0);

var mesh12= new THREE.Mesh(marc1,material6);
//scene.add(mesh12);
mesh12.position.set(-10,15,-9.5);
mesh12.rotation.set(1.57,0,0);

//Vidrio
var vid1 = new THREE.CylinderGeometry(2.5, 2.5, 2, 50);
var material7 = new THREE.MeshLambertMaterial({
    color:0xC4F3FF,
})
var mesh11= new THREE.Mesh(vid1,material7);
//scene.add(mesh11);
mesh11.position.set(-10,15,9.6);
mesh11.rotation.set(1.57,0,0);

var mesh12= new THREE.Mesh(vid1,material7);
//scene.add(mesh12);
mesh12.position.set(-10,15,-9.6);
mesh12.rotation.set(1.57,0,0);

//Remolque
//Base
var bas1 = new THREE.BoxGeometry(25,3,20);
var material1 = new THREE.MeshLambertMaterial({
    color:0xB5412F,
})
var mesh13= new THREE.Mesh(bas1,material1);
//scene.add(mesh13);
mesh13.position.set(-35,4,0);

//Conector
var con1 = new THREE.BoxGeometry(4.5,2,2);
var mesh14= new THREE.Mesh(con1,material2);
//scene.add(mesh14);
mesh14.position.set(-20.2,4,5);

var mesh15= new THREE.Mesh(con1,material2);
//scene.add(mesh15);
mesh15.position.set(-20.2,4,-5);

//Ruedas Remolque
var rue1 = new THREE.CylinderGeometry(3, 3, 2, 50);
var mesh16= new THREE.Mesh(rue1,material2);
//scene.add(mesh16);
mesh16.position.set(-28,2,9.5);
mesh16.rotation.set(1.57,0,0);

var mesh17= new THREE.Mesh(rue1,material2);
//scene.add(mesh17);
mesh17.position.set(-43,2,9.5);
mesh17.rotation.set(1.57,0,0);

var mesh18= new THREE.Mesh(rue1,material2);
//scene.add(mesh18);
mesh18.position.set(-28,2,-9.5);
mesh18.rotation.set(1.57,0,0);

var mesh19= new THREE.Mesh(rue1,material2);
//scene.add(mesh19);
mesh19.position.set(-43,2,-9.5);
mesh19.rotation.set(1.57,0,0);

//Caja
var bass = new THREE.BoxGeometry(24,10,18);
var material8 = new THREE.MeshLambertMaterial({
    color:0x00CC11,
})
var mesh20= new THREE.Mesh(bass,material8);
//scene.add(mesh20);
mesh20.position.set(-35,10.5,0);

//Remolque 2
//Base 2
var basee = new THREE.BoxGeometry(25,3,20);
var mesh21= new THREE.Mesh(basee,material1);
//scene.add(mesh21);
mesh21.position.set(-63.7,4,0);

//Conector 2
var conec = new THREE.BoxGeometry(4.5,2,2);
var mesh22= new THREE.Mesh(conec,material2);
//scene.add(mesh22);
mesh22.position.set(-49,4,5);

var mesh23= new THREE.Mesh(conec,material2);
//scene.add(mesh23);
mesh23.position.set(-49,4,-5);

//Ruedas Remolque 2
var rued1 = new THREE.CylinderGeometry(3, 3, 2, 50);
var mesh24= new THREE.Mesh(rued1,material2);
//scene.add(mesh24);
mesh24.position.set(-72,2,9.5);
mesh24.rotation.set(1.57,0,0);

var mesh25= new THREE.Mesh(rued1,material2);
//scene.add(mesh25);
mesh25.position.set(-56,2,9.5);
mesh25.rotation.set(1.57,0,0);

var mesh26= new THREE.Mesh(rued1,material2);
//scene.add(mesh26);
mesh26.position.set(-72,2,-9.5);
mesh26.rotation.set(1.57,0,0);

var mesh27= new THREE.Mesh(rued1,material2);
//scene.add(mesh27);
mesh27.position.set(-56,2,-9.5);
mesh27.rotation.set(1.57,0,0);

//Caja 2
var bass2 = new THREE.BoxGeometry(24,10,18);
var material8 = new THREE.MeshLambertMaterial({
    color:0x0000CC,
})
var mesh28= new THREE.Mesh(bass2,material8);
//scene.add(mesh28);
mesh28.position.set(-63.5,10.5,0);

//Remolque 3
//Base 3
var basee2 = new THREE.BoxGeometry(25,3,20);
var mesh29= new THREE.Mesh(basee2,material1);
//scene.add(mesh29);
mesh29.position.set(-92.4,4,0);

//Conector 3
var conec = new THREE.BoxGeometry(4.5,2,2);
var mesh30= new THREE.Mesh(conec,material2);
//scene.add(mesh30);
mesh30.position.set(-77.8,4,5);

var mesh31= new THREE.Mesh(conec,material2);
//scene.add(mesh31);
mesh31.position.set(-77.8,4,-5);

//Ruedas Remolque 3
var rued2 = new THREE.CylinderGeometry(3, 3, 2, 50);
var mesh32= new THREE.Mesh(rued2,material2);
//scene.add(mesh32);
mesh32.position.set(-101,2,9.5);
mesh32.rotation.set(1.57,0,0);

var mesh33= new THREE.Mesh(rued2,material2);
//scene.add(mesh33);
mesh33.position.set(-84,2,9.5);
mesh33.rotation.set(1.57,0,0);

var mesh34= new THREE.Mesh(rued2,material2);
//scene.add(mesh34);
mesh34.position.set(-101,2,-9.5);
mesh34.rotation.set(1.57,0,0);

var mesh35= new THREE.Mesh(rued2,material2);
//scene.add(mesh35);
mesh35.position.set(-84,2,-9.5);
mesh35.rotation.set(1.57,0,0);

//Caja 2
var bass3 = new THREE.BoxGeometry(24,10,18);
var material8 = new THREE.MeshLambertMaterial({
    color:0xCC00C5,
})
var mesh36= new THREE.Mesh(bass3,material8);
//scene.add(mesh36);
mesh36.position.set(-92.5,10.5,0);



////Luces
/////Luces
var lu01 = new THREE.PointLight(0xffffff,2.1,50,0.8);
lu01.position.set(-10,60,0);
//scene.add(lu01);
var helper01 = new THREE.PointLightHelper(lu01);
//scene.add(helper01);

var lu02 = new THREE.PointLight(0xffffff,2.1,50,0.8);
lu02.position.set(0,20,0);
//scene.add(lu02);
var helper02 = new THREE.PointLightHelper(lu02);
//scene.add(helper02);

var lu03 = new THREE.PointLight(0xffffff,2.1,50,0.8);
lu03.position.set(30,60,0);
//scene.add(lu03);
var helper03 = new THREE.PointLightHelper(lu03);
//scene.add(helper03);

var lu04 = new THREE.PointLight(0xffffff,2.1,50,0.8);
lu04.position.set(-60,20,50);
//scene.add(lu04);
var helper04 = new THREE.PointLightHelper(lu04);
//scene.add(helper04);

const ESC08 = new THREE.Group();
ESC08.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh22, mesh23, mesh24, mesh25, mesh26, mesh27, mesh28, mesh29, mesh30, mesh31, mesh32, mesh33, mesh34, mesh35, mesh36, lu01, lu02);
ESC08.position.set(x,y,z);

return ESC08;
}