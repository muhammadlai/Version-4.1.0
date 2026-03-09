const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById("game-container").appendChild(renderer.domElement);


// LIGHT
const light = new THREE.DirectionalLight(0xffffff,1);
light.position.set(10,20,10);
scene.add(light);


// GROUND
const groundGeometry = new THREE.CircleGeometry(50,64);
const groundMaterial = new THREE.MeshStandardMaterial({
color:0x228B22
});

const ground = new THREE.Mesh(groundGeometry,groundMaterial);
ground.rotation.x = -Math.PI/2;
scene.add(ground);


// PITCH
const pitchGeometry = new THREE.BoxGeometry(5,0.1,20);
const pitchMaterial = new THREE.MeshStandardMaterial({
color:0xd2b48c
});

const pitch = new THREE.Mesh(pitchGeometry,pitchMaterial);
pitch.position.y = 0.05;
scene.add(pitch);


// BALL
const ballGeometry = new THREE.SphereGeometry(0.4,32,32);
const ballMaterial = new THREE.MeshStandardMaterial({
color:0xff0000
});

const ball = new THREE.Mesh(ballGeometry,ballMaterial);
ball.position.set(0,1,8);

scene.add(ball);


// CAMERA POSITION
camera.position.set(0,10,20);
camera.lookAt(0,0,0);


// ANIMATION
function animate(){

requestAnimationFrame(animate);

ball.rotation.x += 0.05;
ball.rotation.y += 0.05;

renderer.render(scene,camera);

}

animate();


// SCREEN RESIZE
window.addEventListener("resize", () => {

camera.aspect = window.innerWidth / window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(window.innerWidth, window.innerHeight);

});
