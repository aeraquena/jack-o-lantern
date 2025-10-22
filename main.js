// drag - draw a vector from where it hangs and where mouse cursor is
// put pumpkin along that vector as far as it goes
import * as THREE from "three";
import { DragControls } from "three/addons/controls/DragControls.js";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const objects = [];

let frameNumber = 0;

let velocity = 0;

let startMousePosition = new THREE.Vector2();

// instantiate a loader
const loader = new OBJLoader();

// load a resource
loader.load(
  // resource URL
  "pumpkin.obj",
  // called when resource is loaded
  function (object) {
    scene.add(object);
  },
  // called when loading is in progress
  function (xhr) {
    console.log((xhr.loaded / xhr.total) * 100 + "% loaded");
  },
  // called when loading has errors
  function (error) {
    console.log("An error happened");
  }
);

// top where string is attached
const topGeometry = new THREE.BoxGeometry(0.2, 0.2, 0.2);
const topMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
const topCube = new THREE.Mesh(topGeometry, topMaterial);
topCube.position.y = 3;
scene.add(topCube);

// pumpkin

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xffa500 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
objects.push(cube);

// line
const lineMaterial = new THREE.LineBasicMaterial({
  color: 0x0000ff,
});

const points = [];
points.push(topCube.position);
points.push(cube.position);

const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

const line = new THREE.Line(lineGeometry, material);
scene.add(line);

const light = new THREE.AmbientLight(0x404040);
scene.add(light);

camera.position.z = 5;

const controls = new DragControls(objects, camera, renderer.domElement);

const gravity = new THREE.Vector2(0, -0.01);

let isBeingHeld = false;

// add event listener to highlight dragged objects

controls.addEventListener("dragstart", function (event) {
  //event.object.material.emissive.set(0xaaaaaa);
  startMousePosition = getMousePosition();

  // Reset velocity to 0
  velocity = 0;

  //console.log(getMousePosition());
  // record mouse x y position

  isBeingHeld = true;
});

controls.addEventListener("dragend", function (event) {
  //event.object.material.emissive.set(0x000000);
  // record mouse x y position

  // calculate the delta
  console.log("start mouse position: ", startMousePosition);
  console.log("end mouse position: ", getMousePosition());
  console.log(getMousePosition().sub(startMousePosition));

  isBeingHeld = false;

  // determine gravitational force, represent as vector
});

function getMousePosition() {
  const mouse = new THREE.Vector2();
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  return mouse;
}

function animate() {
  if (isBeingHeld) {
  } else {
    // delta time that passed since last time
    velocity += gravity.y;
    cube.position.y += velocity;
  }

  const points = [];
  points.push(topCube.position);
  points.push(cube.position);

  // update it so that the line is attached to the pumpkin cube
  line.geometry.setFromPoints(points);

  frameNumber++;
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
