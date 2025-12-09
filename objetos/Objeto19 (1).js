import * as THREE from "../js/three.module.js";

export default function E01({x,y,z}){

// Espacio para colocar los objetos
    
var geometry01 = new THREE.SphereGeometry(5.5, 32, 32);
var texture1 = new THREE.TextureLoader().load("./assets/jackr.png");
var material01 = new THREE.MeshLambertMaterial({map:texture1});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(0,50,0);
mesh01.castShadow = true;

var geometry02 = new THREE.TorusGeometry(10, 3, 16, 100);
var material02 = new THREE.MeshLambertMaterial ({
    color:0xFFEAD7,
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,54,0);
mesh02.rotation.set(-30,0,0);
mesh02.scale.set(.5,.5,.7);
mesh02.castShadow = true;

var geometry03 = new THREE.CylinderGeometry(.5, 5.5, 10, 36, 1);
var material03 = new THREE.MeshLambertMaterial ({
    color:0xD20103,
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,58,0);
mesh03.castShadow = true;

var geometry04 = new THREE.SphereGeometry(1.5, 32, 32);
var material04 = new THREE.MeshLambertMaterial ({
    color:0xFFEAD7,
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(0,63,0);
mesh04.castShadow = true;


//rostro

var geometry3 = new THREE.TorusGeometry(10, 3, 16, 100);
var material3 = new THREE.MeshLambertMaterial ({
    color:0xffffff,
})
var mesh3 = new THREE.Mesh(geometry3,material3);
//scene.add(mesh3);
mesh3.position.set(0,48.5,0);
mesh3.rotation.set(0,1.5,0);
mesh3.scale.set(.5,.6,.7);
mesh03.castShadow = true;




//////cuerpo

var geometry05 = new THREE.CylinderGeometry(5.4, 2.5, 11, 36, 1);
var material05 = new THREE.MeshLambertMaterial ({
    color:0xD20103,
})
var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(0,36,0);
mesh05.castShadow = true;

var geometry06 = new THREE.SphereGeometry(5, 32, 32);
var mesh06 = new THREE.Mesh(geometry06,material05);
//scene.add(mesh06);
mesh06.position.set(-.5,40.5,0);
mesh06.scale.set(1.1,.7,1.1);
mesh06.castShadow = true;

var geometry07 = new THREE.CylinderGeometry(2.5, 2.5, 2, 36, 1);
var material07 = new THREE.MeshLambertMaterial ({
    color:0x000000,
})
var mesh07 = new THREE.Mesh(geometry07,material07);
//scene.add(mesh07);
mesh07.position.set(0,30,0);
mesh07.castShadow = true;

var geometry08 = new THREE.CylinderGeometry(2.5, 3.5, 4, 36, 1);
var mesh08 = new THREE.Mesh(geometry08,material05);
//scene.add(mesh08);
mesh08.position.set(0,27,0);
mesh08.castShadow = true;

var geometry09 = new THREE.SphereGeometry(3.5, 32, 32);
var mesh09 = new THREE.Mesh(geometry09,material05);
//scene.add(mesh09);
mesh09.position.set(0,26,0);
mesh09.scale.set(1,.7,1);
mesh09.castShadow = true;

var geometry10 = new THREE.CylinderGeometry(1.3, 1.3, 15, 36, 1);
var mesh10 = new THREE.Mesh(geometry10,material05);
//scene.add(mesh10);
mesh10.position.set(-2,18,2);
mesh10.rotation.set(0,0,-.3);
mesh10.castShadow = true;

var geometry11 = new THREE.CylinderGeometry(1.3, 1.3, 15, 36, 1);
var mesh11 = new THREE.Mesh(geometry11,material05);
//scene.add(mesh11);
mesh11.position.set(8,24,-2);
mesh11.rotation.set(0,0,1.4);
mesh11.castShadow = true;

var geometry12 = new THREE.CylinderGeometry(1.3, 1.3, 15, 36, 1);
var mesh12 = new THREE.Mesh(geometry12,material05);
//scene.add(mesh12);
mesh12.position.set(14.9,16.3,-2);
mesh12.rotation.set(0,0,0);
mesh12.castShadow = true;

var geometry13 = new THREE.CylinderGeometry(1.3, 1.3, 15, 36, 1);
var mesh13 = new THREE.Mesh(geometry13,material05);
//scene.add(mesh13);
mesh13.position.set(-7.5,5,2);
mesh13.rotation.set(0,0,-0.5);
mesh13.castShadow = true;

var geometry14 = new THREE.CylinderGeometry(1.4, 1.4, 10, 36, 1);
var mesh14 = new THREE.Mesh(geometry14,material07);
//scene.add(mesh14);
mesh14.position.set(14.9,13,-2);
mesh14.rotation.set(0,0,0);
mesh14.castShadow = true;

var geometry15 = new THREE.CylinderGeometry(1.4, 1.4, 10, 36, 1);
var mesh15 = new THREE.Mesh(geometry15,material07);
//scene.add(mesh15);
mesh15.position.set(-8.5,3,2);
mesh15.rotation.set(0,0,-0.5);
mesh15.castShadow = true;

var geometry16 = new THREE.SphereGeometry(5, 32, 32);
var mesh16 = new THREE.Mesh(geometry16,material07);
//scene.add(mesh16);
mesh16.position.set(-10,-1.5,2);
mesh16.scale.set(.6,.3,.4);
mesh16.castShadow = true;

var geometry17 = new THREE.SphereGeometry(5, 32, 32);
var mesh17 = new THREE.Mesh(geometry17,material07);
//scene.add(mesh17);
mesh17.position.set(15.9,9,-2);
mesh17.scale.set(.6,.3,.4);
mesh17.castShadow = true;

var geometry18 = new THREE.TorusGeometry(10, 3, 16, 100);
var material18 = new THREE.MeshLambertMaterial ({
    color:0xFFEAD7,
})
var mesh18 = new THREE.Mesh(geometry18,material18);
//scene.add(mesh18);
mesh18.position.set(15,18,-2);
mesh18.rotation.set(1.5707,0,0);
mesh18.scale.set(.2,.2,.4);
mesh18.castShadow = true;

var geometry19 = new THREE.TorusGeometry(10, 3, 16, 100);
var material19 = new THREE.MeshLambertMaterial ({
    color:0xFFEAD7,
})
var mesh19 = new THREE.Mesh(geometry19,material19);
//scene.add(mesh19);
mesh19.position.set(-6.5,6.9,2);
mesh19.rotation.set(1.5707,0,0);
mesh19.scale.set(.2,.2,.4);
mesh19.castShadow = true;

///////// brazos

var geometry20 = new THREE.CylinderGeometry(1.3, 1.3, 15, 36, 1);
var mesh20 = new THREE.Mesh(geometry20,material05);
//scene.add(mesh20);
mesh20.position.set(-2,35,6);
mesh20.rotation.set(-.4,0,0);
mesh20.castShadow = true;

var geometry21 = new THREE.CylinderGeometry(1.3, 1.3, 10, 36, 1);
var mesh21 = new THREE.Mesh(geometry21,material05);
//scene.add(mesh21);
mesh21.position.set(-.3,24,8.7);
mesh21.rotation.set(0,0,.4);
mesh21.castShadow = true;

var geometry22 = new THREE.CylinderGeometry(1.3, 1.3, 15, 36, 1);
var mesh22 = new THREE.Mesh(geometry22,material05);
//scene.add(mesh22);
mesh22.position.set(-2,40,-10);
mesh22.rotation.set(1.5,0,0);
mesh22.castShadow = true;

var geometry23 = new THREE.CylinderGeometry(1.3, 1.3, 10, 36, 1);
var mesh23 = new THREE.Mesh(geometry23,material05);
//scene.add(mesh23);
mesh23.position.set(-2,42.8,-19);
mesh23.rotation.set(-.7,0,0);
mesh23.castShadow = true;

var geometry24 = new THREE.TorusGeometry(10, 3, 16, 100);
var material24 = new THREE.MeshLambertMaterial ({
    color:0xFFEAD7,
})
var mesh24 = new THREE.Mesh(geometry24,material24);
//scene.add(mesh24);
mesh24.position.set(1.1,18.5,9);
mesh24.rotation.set(1.5707,0,0);
mesh24.scale.set(.2,.2,.4);
mesh24.castShadow = true;

var geometry25 = new THREE.TorusGeometry(10, 3, 16, 100);
var material25 = new THREE.MeshLambertMaterial ({
    color:0xFFEAD7,
})
var mesh25 = new THREE.Mesh(geometry25,material25);
//scene.add(mesh25);
mesh25.position.set(-1.1,46.8,-22.5);
mesh25.rotation.set(1.5707,0,0);
mesh25.scale.set(.2,.2,.4);
mesh25.castShadow = true;

var geometry26 = new THREE.SphereGeometry(5, 32, 32);
var material26 = new THREE.MeshLambertMaterial ({
    color:0xffffff,
})
var mesh26 = new THREE.Mesh(geometry26,material26);
//scene.add(mesh26);
mesh26.position.set(-1.1,49,-22.4);
mesh26.scale.set(.3,.6,.4);
mesh26.castShadow = true;

var geometry27 = new THREE.SphereGeometry(5, 32, 32);
var material27 = new THREE.MeshLambertMaterial ({
    color:0xffffff,
})
var mesh27 = new THREE.Mesh(geometry27,material27);
//scene.add(mesh27);
mesh27.position.set(1,17,9);
mesh27.scale.set(.3,.6,.4);
mesh27.castShadow = true;

var geometry28 = new THREE.CylinderGeometry(6, 1, 15, 36, 1);
var material28 = new THREE.MeshLambertMaterial ({
    color:0xffffff,
})
var mesh28 = new THREE.Mesh(geometry28,material28);
//scene.add(mesh28);
mesh28.position.set(4,40,0);
mesh28.scale.set(.6,1,.7);
mesh28.rotation.set(0,0,.5);
mesh28.castShadow = true;

  const ESC19 = new THREE.Group();
ESC19.add(mesh01, mesh02, mesh03, mesh3, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh22, mesh23, mesh24, mesh25, mesh26, mesh27, mesh28);
ESC19.position.set(x,y,z);

return ESC19;
}