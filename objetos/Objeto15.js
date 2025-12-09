import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

// Espacio para colocar los objetos
//Piedra
var Piedra = new THREE.OctahedronGeometry(9.5, 1);
var material1 = new THREE.MeshLambertMaterial({
    color:0xA1A1A1, side: THREE.DoubleSide,
})
var mesh1 = new THREE.Mesh(Piedra,material1);
scene.add(mesh1);
mesh1.position.set(0,0,0);

var Piedra2 = new THREE.OctahedronGeometry(9, 1);
var material1 = new THREE.MeshLambertMaterial({
    color:0xE8E8E8, side: THREE.DoubleSide,
})
var mesh2 = new THREE.Mesh(Piedra2,material1);
scene.add(mesh2);
mesh2.position.set(0,1.3,0);



/////Luces
var lu01 = new THREE.PointLight(0x575757,3,200,1);
lu01.position.set(0,60,0);
scene.add(lu01);
var helper01 = new THREE.PointLightHelper(lu01);
scene.add(helper01);

var lu02 = new THREE.PointLight(0x575757,3,200,1);
lu02.position.set(10,20,60);
scene.add(lu02);
var helper02 = new THREE.PointLightHelper(lu02);
scene.add(helper02);

var lu03 = new THREE.PointLight(0x575757,3,200,1);
lu03.position.set(0,20,-60);
scene.add(lu03);
var helper03 = new THREE.PointLightHelper(lu03);
scene.add(helper03);

var lu04 = new THREE.PointLight(0x575757,3,200,1);
lu04.position.set(60,20,0);
scene.add(lu04);
var helper04 = new THREE.PointLightHelper(lu04);
scene.add(helper04);

var lu05 = new THREE.PointLight(0x575757,3,200,1);
lu05.position.set(-60,20,0);
scene.add(lu05);
var helper05 = new THREE.PointLightHelper(lu05);
scene.add(helper05);

        const ESC15 = new THREE.Group();
    ESC15.add(Piedra, mesh1, Piedra2, mesh2, lu01, lu02, lu03, lu04, lu05);
    ESC15.position.set(x,y,z);
    
    return ESC15;
    }