import * as THREE from  'three';
import { OrbitControls } from '../build/jsm/controls/OrbitControls.js';
import {initRenderer, 
        initCamera,
        initDefaultBasicLight,
        setDefaultMaterial,
        InfoBox,
        onWindowResize,
        createGroundPlaneXZ} from "../libs/util/util.js";

let scene, renderer, camera, material, light, orbit; // Initial variables
scene = new THREE.Scene();    // Create main scene
renderer = initRenderer();    // Init a basic renderer
material = setDefaultMaterial(); // create a basic material
light = initDefaultBasicLight(scene); // Create a basic light to illuminate the scene
camera = initCamera(new THREE.Vector3(0, 15, 30)); // Init camera in this position
scene.add(camera); // Add camera to the scene
orbit = new OrbitControls( camera, renderer.domElement ); // Enable mouse rotation, pan, zoom etc.

// Listen window size changes
window.addEventListener( 'resize', function(){onWindowResize(camera, renderer)}, false );

// Show axes (parameter is size of each axis)
let axesHelper = new THREE.AxesHelper( 12 );
scene.add( axesHelper );

// create the ground plane
let plane = createGroundPlaneXZ(20, 20)
scene.add(plane);

// create a cube
let cube1Geometry = new THREE.BoxGeometry(1, 1, 1);
let cube1 = new THREE.Mesh(cube1Geometry, material);
// position the cube
cube1.position.set(0.0, 0.5, 0.0);
cube1.scale.set(11, 0.3, 6);
cube1.translateY(3)
// add the cube to the scene
scene.add(cube1);

let cylinderGeometry = new THREE.CylinderGeometry(0.1, 0.1, 3, 100);
const cylinderMeterial = new THREE.MeshBasicMaterial({color: "rgba(255, 0, 0, 1)"});

let pe1 = new THREE.Mesh(cylinderGeometry, cylinderMeterial);
pe1.scale.set(1/11, 1/0.3, 1/6)
pe1.translateX((5.5-0.1)/11)
pe1.translateY(-1.5/0.3)
pe1.translateZ((3-0.1)/6)

let pe2 = new THREE.Mesh(cylinderGeometry, cylinderMeterial);
pe2.scale.set(1/11, 1/0.3, 1/6)
pe2.translateX((-5.5+0.1)/11)
pe2.translateY(-1.5/0.3)
pe2.translateZ((3-0.1)/6)

let pe3 = new THREE.Mesh(cylinderGeometry, cylinderMeterial);
pe3.scale.set(1/11, 1/0.3, 1/6)
pe3.translateX((-5.5+0.1)/11)
pe3.translateY(-1.5/0.3)
pe3.translateZ((-3+0.1)/6)


let pe4 = new THREE.Mesh(cylinderGeometry, cylinderMeterial);
pe4.scale.set(1/11, 1/0.3, 1/6)
pe4.translateX((5.5-0.1)/11)
pe4.translateY(-1.5/0.3)
pe4.translateZ((-3+0.1)/6)


cube1.add(pe1);
cube1.add(pe2);
cube1.add(pe3);
cube1.add(pe4);

cube1.translateY(-0.5)

// Use this to show information onscreen
let controls = new InfoBox();
  controls.add("Basic Scene");
  controls.addParagraph();
  controls.add("Use mouse to interact:");
  controls.add("* Left button to rotate");
  controls.add("* Right button to translate (pan)");
  controls.add("* Scroll to zoom in/out.");
  controls.show();

render();
function render()
{
  requestAnimationFrame(render);
  renderer.render(scene, camera) // Render scene
}