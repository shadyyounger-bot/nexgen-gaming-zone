// ===============================
// NEXGEN LUXURY 3D EXPERIENCE
// THREE.JS ANIMATION
// ===============================


const canvas = document.querySelector("#bg");


// Scene

const scene = new THREE.Scene();



// Camera

const camera = new THREE.PerspectiveCamera(

75,

window.innerWidth / window.innerHeight,

0.1,

1000

);


camera.position.z = 6;





// Renderer


const renderer = new THREE.WebGLRenderer({

canvas:canvas,

alpha:true,

antialias:true

});


renderer.setSize(

window.innerWidth,

window.innerHeight

);


renderer.setPixelRatio(

window.devicePixelRatio

);






// ===============================
// PREMIUM PARTICLES
// ===============================


const particleGeometry = new THREE.BufferGeometry();


const particleCount = 1800;


const particlePosition = new Float32Array(

particleCount * 3

);



for(let i=0;i<particleCount*3;i++){


particlePosition[i] =

(Math.random()-0.5)*25;


}



particleGeometry.setAttribute(

"position",

new THREE.BufferAttribute(

particlePosition,

3

)

);





const particleMaterial = new THREE.PointsMaterial({

color:0xd4af37,

size:0.025,

transparent:true,

opacity:.8

});




const particles = new THREE.Points(

particleGeometry,

particleMaterial

);



scene.add(particles);








// ===============================
// 3D GAMING CORE
// ===============================



const geometry = new THREE.BoxGeometry(

1.4,

1.4,

1.4

);



const material = new THREE.MeshStandardMaterial({

color:0x00a8ff,

metalness:.9,

roughness:.2

});



const gamingCore = new THREE.Mesh(

geometry,

material

);



gamingCore.position.x = 3;


gamingCore.position.y = .5;



scene.add(gamingCore);







// ===============================
// LIGHTING
// ===============================


const goldLight = new THREE.PointLight(

0xd4af37,

3,

100

);


goldLight.position.set(

5,

5,

5

);



scene.add(goldLight);




const blueLight = new THREE.PointLight(

0x00a8ff,

2,

100

);



blueLight.position.set(

-5,

-2,

5

);



scene.add(blueLight);





scene.add(

new THREE.AmbientLight(

0xffffff,

.5

)

);







// ===============================
// MOUSE PARALLAX
// ===============================


let mouseX = 0;

let mouseY = 0;



document.addEventListener(

"mousemove",

(e)=>{


mouseX =

(e.clientX / window.innerWidth)-0.5;



mouseY =

(e.clientY / window.innerHeight)-0.5;



}

);







// ===============================
// ANIMATION
// ===============================


function animate(){


requestAnimationFrame(animate);





particles.rotation.y +=0.0005;

particles.rotation.x +=0.0002;






gamingCore.rotation.x +=0.008;

gamingCore.rotation.y +=0.012;





camera.position.x +=

(mouseX * 0.5 - camera.position.x)

*0.02;




camera.position.y +=

(-mouseY * 0.5 - camera.position.y)

*0.02;





camera.lookAt(scene.position);



renderer.render(

scene,

camera

);



}



animate();







// ===============================
// RESPONSIVE
// ===============================


window.addEventListener(

"resize",

()=>{


camera.aspect =

window.innerWidth /

window.innerHeight;



camera.updateProjectionMatrix();




renderer.setSize(

window.innerWidth,

window.innerHeight

);



}

);
