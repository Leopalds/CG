import * as THREE from  'three';
import { OrbitControls } from '../build/jsm/controls/OrbitControls.js';
import GUI from '../libs/util/dat.gui.module.js'
import {initRenderer, 
        initCamera,
        initDefaultBasicLight,
        setDefaultMaterial,
        InfoBox,
        onWindowResize,
        createGroundPlaneXZ} from "../libs/util/util.js";

let scene, renderer, camera, material, light, orbit;; // Initial variables
scene = new THREE.Scene();    // Create main scene
renderer = initRenderer();    // Init a basic renderer
camera = initCamera(new THREE.Vector3(0, 15, 30)); // Init camera in this position
material = setDefaultMaterial(); // create a basic material
light = initDefaultBasicLight(scene); // Create a basic light to illuminate the scene
orbit = new OrbitControls( camera, renderer.domElement ); // Enable mouse rotation, pan, zoom etc.

// Listen window size changes
window.addEventListener( 'resize', function(){onWindowResize(camera, renderer)}, false );

// Show axes (parameter is size of each axis)
let axesHelper = new THREE.AxesHelper( 12 );
scene.add( axesHelper );

// create the ground plane
let plane = createGroundPlaneXZ(20, 20)
scene.add(plane);

// sphere Geometry and material
let shepereGeometry = new THREE.SphereGeometry(1, 100, 64);
let sphereMaterial = new THREE.MeshBasicMaterial({color: "rgba(255, 0, 0, 1)"});


const sphere1 = new THREE.Mesh( shepereGeometry, sphereMaterial );
const sphere2 = new THREE.Mesh( shepereGeometry, sphereMaterial );
// position the sphere
sphere1.position.set(-9, 1, -5);
sphere2.position.set(-9, 1, 5);
// add the cube to the scene
scene.add(sphere1);
scene.add(sphere2);

const sphereConfig1 = {
  destination: new THREE.Vector3(9, 1, -5),
  sphere: sphere1,
  alpha: 0.01,
  move: false
}

const sphereConfig2 = {
  destination: new THREE.Vector3(9, 1, 5),
  sphere: sphere2,
  alpha: 0.01,
  move: false
}

var controls = new function ()
{
  this.moveSphere1 = function(){
    sphereConfig1.move = true
  }

  this.moveSphere2 = function() {
    sphereConfig2.move = true
  }

  this.reset = function(){
    sphereConfig1.move = false;
    sphere1.position.set(-9, 1, -5);
    sphereConfig2.move = false;
    sphere2.position.set(-9, 1, 5);
  };
};

function move(sphereConfig){
  if(!sphereConfig.move) return;

  if(sphereConfig.destination.x <= sphereConfig.sphere.position.x) return;

  sphereConfig.sphere.translateX(0.1);
}

// GUI interface
var gui = new GUI();
gui.add(controls, 'moveSphere1', true).name("Esfera 1");
gui.add(controls, 'moveSphere2', true).name("Esfera 2");
gui.add(controls, 'reset',true).name("Reset");

render();
function render()
{
  move(sphereConfig1);
  move(sphereConfig2);

  requestAnimationFrame(render);
  renderer.render(scene, camera) // Render scene
}
