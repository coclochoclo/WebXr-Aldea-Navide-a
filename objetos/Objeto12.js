import * as THREE from "./three.module.js";

export default function E01({x,y,z}){

var geometry01 = new THREE.SphereGeometry(5.5, 32, 32);
var material01 = new THREE.MeshLambertMaterial ({
    color:0xFFD698, 
})
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(0,10,0);
mesh01.scale.set(1.05,.8,1);
mesh01.castShadow = true;

///gorro navideño
var geometry03 = new THREE.CylinderGeometry(.5, 5, 15, 36, 1);
var material03 = new THREE.MeshLambertMaterial ({
    color:0xDBDBDB, 
})
var mesh03 = new THREE.Mesh(geometry03,material03);
//scene.add(mesh03);
mesh03.position.set(0,20,0);
mesh03.castShadow = true;

var geometry04 = new THREE.SphereGeometry(1.5, 32, 32);
var material04 = new THREE.MeshLambertMaterial ({
    color:0xFF5B5B, 
})
var mesh04 = new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(0,28,0);
mesh04.castShadow = true;


//rostro
var geometry05 = new THREE.CylinderGeometry(.2, .5, 3, 36, 1);
var material05 = new THREE.MeshLambertMaterial ({
    color:0xFFA55B, 
})

var mesh05 = new THREE.Mesh(geometry05,material05);
//scene.add(mesh05);
mesh05.position.set(0,9,6);
mesh05.rotation.set(1.5,0,0);
mesh05.castShadow = true;

var geometry06 = new THREE.SphereGeometry(1.5, 32, 32);
var material06 = new THREE.MeshLambertMaterial ({
    color:0xffffff, 
})
var mesh06 = new THREE.Mesh(geometry06,material06);
//scene.add(mesh06);
mesh06.position.set(-2,10,3.8);
mesh06.scale.set(1.4,.7,1);
mesh06.rotation.set(3.5,0,0);
mesh06.castShadow = true;

var geometry07 = new THREE.SphereGeometry(1.5, 32, 32);
var material7 = new THREE.MeshLambertMaterial ({
    color:0xffffff, 
})
var mesh07 = new THREE.Mesh(geometry07,material7);
//scene.add(mesh07);
mesh07.position.set(2,10,3.8);
mesh07.scale.set(1.4,.7,1);
mesh07.rotation.set(3.5,0,0);
mesh07.castShadow = true;

var geometry08 = new THREE.SphereGeometry(.5, 32, 32);
var material08 = new THREE.MeshLambertMaterial ({
    color:0x000000, 
})
var mesh08 = new THREE.Mesh(geometry08,material08);
//scene.add(mesh08);
mesh08.position.set(3,9.7,4.9);
mesh08.scale.set(1,1,.7);
mesh08.castShadow = true;

var geometry09 = new THREE.SphereGeometry(.5, 32, 32);
var material09 = new THREE.MeshLambertMaterial ({
    color:0x000000, 
})
var mesh09 = new THREE.Mesh(geometry09,material09);
//scene.add(mesh09);
mesh09.position.set(-2.4,9.7,5);
mesh09.scale.set(1,1,.8);
mesh09.castShadow = true;

///cuerpo
var geometry02 = new THREE.SphereGeometry(5, 32, 32);
var material02 = new THREE.MeshLambertMaterial ({
    color:0xDBDBDB, 
})
var mesh02 = new THREE.Mesh(geometry02,material02);
//scene.add(mesh02);
mesh02.position.set(0,0,0 );
mesh02.scale.set(.9,1.2 ,.8);
mesh02.castShadow = true;

var geometry10 = new THREE.SphereGeometry(.9, 32, 32);
var material10 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh10 = new THREE.Mesh(geometry10,material10);
//scene.add(mesh10);
mesh10.position.set(0,0,3.8);
mesh10.scale.set(1,.7 ,.5);
mesh10.castShadow = true;

var geometry11 = new THREE.SphereGeometry(.9, 32, 32);
var material11 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh11 = new THREE.Mesh(geometry11,material11);
//scene.add(mesh11);
mesh11.position.set(0,2,3.6);
mesh11.scale.set(1,.7 ,.5);
mesh11.castShadow = true;

var geometry12 = new THREE.SphereGeometry(.9, 32, 32);
var material12 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh12 = new THREE.Mesh(geometry12,material12);
//scene.add(mesh12);
mesh12.position.set(0,-2,3.5);
mesh12.scale.set(1,.7 ,.5);
mesh12.castShadow = true;

var geometry13 = new THREE.SphereGeometry(.9, 32, 32);
var material13 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh13 = new THREE.Mesh(geometry13,material13);
//scene.add(mesh13);
mesh13.position.set(0,4,2.9);
mesh13.scale.set(1,.7 ,.5);
mesh13.castShadow = true;

////// brazos
var geometry14 = new THREE.CylinderGeometry(1.2, 1, 10, 36, 1);
var material14 = new THREE.MeshLambertMaterial ({
    color:0xDBDBDB, 
})
var mesh14= new THREE.Mesh(geometry14,material14);
//scene.add(mesh14);
mesh14.position.set(6,1,0);
mesh14.rotation.set(0,0,1);
mesh14.castShadow = true;

var geometry23 = new THREE.CylinderGeometry(1.2, 1, 10, 36, 1);
var material23 = new THREE.MeshLambertMaterial ({
    color:0xDBDBDB, 
})
var mesh23= new THREE.Mesh(geometry23,material23);
//scene.add(mesh23);
mesh23.position.set(-6,1,0);
mesh23.rotation.set(0,0,-1);
mesh23.castShadow = true;


///// piernas

var geometry15 = new THREE.CylinderGeometry(1.2, 1, 10, 36, 1);
var material15 = new THREE.MeshLambertMaterial ({
    color:0xDBDBDB, 
})
var mesh15= new THREE.Mesh(geometry15,material15);
//scene.add(mesh15);
mesh15.position.set(2,-5,0);
mesh15.castShadow = true;

var geometry16 = new THREE.CylinderGeometry(1.2, 1, 10, 36, 1);
var material16 = new THREE.MeshLambertMaterial ({
    color:0xDBDBDB, 
})
var mesh16= new THREE.Mesh(geometry16,material16);
//scene.add(mesh16);
mesh16.position.set(-2,-5,0);
mesh16.castShadow = true;


var geometry20 = new THREE.CylinderGeometry(.5, 2, 10, 4, 1);
var material20 = new THREE.MeshLambertMaterial ({
    color:0xFF5B5B, 
})
var mesh20= new THREE.Mesh(geometry20,material20);
//scene.add(mesh20);
mesh20.position.set(2,-10,3.9);
mesh20.rotation.set(1.59,4,0);

var geometry21 = new THREE.CylinderGeometry(.5, 2, 10, 4, 1);
var material21 = new THREE.MeshLambertMaterial ({
    color:0xFF5B5B, 
})
var mesh21= new THREE.Mesh(geometry21,material21);
//scene.add(mesh21);
mesh21.position.set(-2,-10,3.9);
mesh21.rotation.set(1.59,4,0);
mesh21.castShadow = true;

/////////bufanda
var geometry17 = new THREE.TorusGeometry(10, 3, 16, 100);
var material17 = new THREE.MeshLambertMaterial ({
    color:0xFF5B5B, 
})
var mesh17 = new THREE.Mesh(geometry17,material17);
//scene.add(mesh17);
mesh17.position.set(0,5,0);
mesh17.rotation.set(1.57,0,0);
mesh17.scale.set(.3,.3,.5);
mesh17.castShadow = true;


/////////guantes
var geometry18 = new THREE.SphereGeometry(1.5, 32, 32);
var material18 = new THREE.MeshLambertMaterial ({
    color:0xFF5B5B, 
})
var mesh18 = new THREE.Mesh(geometry18,material18);
//scene.add(mesh18);
mesh18.position.set(10,-1.5,0);
mesh18.castShadow = true;

var geometry19 = new THREE.SphereGeometry(1.5, 32, 32);
var material19 = new THREE.MeshLambertMaterial ({
    color:0xFF5B5B, 
})
var mesh19 = new THREE.Mesh(geometry19,material19);
//scene.add(mesh19);
mesh19.position.set(-10,-1.5,0);
mesh19.castShadow = true;

///////////orejas

var geometry24 = new THREE.SphereGeometry(2, 32, 32);
var material24 = new THREE.MeshLambertMaterial ({
    color:0xFFD698, 
})
var mesh24 = new THREE.Mesh(geometry24,material24);
//scene.add(mesh24);
mesh24.position.set(-6,10,0);
mesh24.scale.set(1.2,.9,.5);
mesh24.rotation.set(0,0,-.5);
mesh24.castShadow = true;

var geometry22 = new THREE.SphereGeometry(2, 32, 32);
var material22 = new THREE.MeshLambertMaterial ({
    color:0xFFD698, 
})
var mesh22 = new THREE.Mesh(geometry22,material22);
//scene.add(mesh22);
mesh22.position.set(6,10,0);
mesh22.scale.set(1.2,.9,.5);
mesh22.rotation.set(0,0,.5);
mesh22.castShadow = true;

//////////////cabello

var geometry25 = new THREE.TorusGeometry(8.9,4,10,14,3.14);
var material25 = new THREE.MeshLambertMaterial ({
color:0xD7AEFC,
})
var mesh25 = new THREE.Mesh(geometry25,material25);
//scene.add(mesh25);
mesh25.position.set(0,10,1.5);
mesh25.scale.set(.5,.4,.6);
mesh25.castShadow = true;

var geometry26 = new THREE.BoxGeometry(2,6.5,1.5);
var material26 = new THREE.MeshLambertMaterial ({
color:0xD7AEFC,
})
var mesh26 = new THREE.Mesh(geometry26,material26);
//scene.add(mesh26);
mesh26.position.set(-2,12,4);
mesh26.rotation.set(0,.5,-1);
mesh26.castShadow = true;

var geometry27 = new THREE.BoxGeometry(2,6.5,1.5);
var material27 = new THREE.MeshLambertMaterial ({
color:0xD7AEFC,
})
var mesh27 = new THREE.Mesh(geometry27,material27);
//scene.add(mesh27);
mesh27.position.set(2,12,4);
mesh27.rotation.set(0,-.5,1);

var geometry28 = new THREE.SphereGeometry(4.5, 32, 32);
var material28 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh28 = new THREE.Mesh(geometry28,material28);
//scene.add(mesh28);
mesh28.position.set(0,10,-1);
mesh28.scale.set(1.25,1.1,1.1);
mesh28.castShadow = true;

var geometry29 = new THREE.CylinderGeometry(1, 2, 5, 36, 1);
var material29 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh29= new THREE.Mesh(geometry29,material29);
//scene.add(mesh29);
mesh29.position.set(5.8,7,-2);
mesh29.rotation.set(0,0,1);
mesh29.castShadow = true;

var geometry30 = new THREE.CylinderGeometry(1, 2, 5, 36, 1);
var material30 = new THREE.MeshLambertMaterial ({
    color:0xD7AEFC, 
})
var mesh30= new THREE.Mesh(geometry30,material30);
//scene.add(mesh30);
mesh30.position.set(-5.8,7,-2);
mesh30.rotation.set(0,0,-1);
mesh13
   const ESC12 = new THREE.Group();
ESC12.add(mesh01, mesh02, mesh03, mesh04, mesh05, mesh06, mesh07, mesh08, mesh09, mesh10, mesh11, mesh12, mesh13, mesh14, mesh15, mesh16, mesh17, mesh18, mesh19, mesh20, mesh21, mesh22, mesh23, mesh24, mesh25, mesh26, mesh27, mesh28, mesh29, mesh30);
ESC12.position.set(x,y,z);

return ESC12;
}