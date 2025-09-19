import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

let camera, scene, renderer, guiData;
let cube, material, geometry;
let texture;


init();


function init() {
   scene = new THREE.Scene();
   camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 0.1, 1000 );

   renderer = new THREE.WebGLRenderer();
   renderer.setSize( window.innerWidth, window.innerHeight );
   document.body.appendChild( renderer.domElement );

   // Creating new texture
   texture = new THREE.TextureLoader().load( 'croagh-removebg.png' );
   const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
   texture.anisotropy = maxAnisotropy;
   material = new THREE.MeshBasicMaterial( { map: texture } );

   // create cube
   geometry = new THREE.BoxGeometry( 1, 1, 1 );
   //material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
   cube = new THREE.Mesh( geometry, material );
   scene.add( cube );
   camera.position.z = 5;
}

const canvas = document.querySelector("canvas");

function startRecording() {
  const chunks = []; // here we will store our recorded media chunks (Blobs)
  const stream = canvas.captureStream(); // grab our canvas MediaStream
  const rec = new MediaRecorder(stream); // init the recorder
  // every time the recorder has new data, we will store it in our array
  rec.ondataavailable = e => chunks.push(e.data);
  // only when the recorder stops, we construct a complete Blob from all the chunks
  rec.onstop = e => exportVid(new Blob(chunks, {type: 'video/webm'}));
  
  rec.start();
  setTimeout(()=>rec.stop(), 10000); // stop recording in 3s
}

function exportVid(blob) {
  const vid = document.createElement('video');
  vid.src = URL.createObjectURL(blob);
  vid.controls = true;
  document.body.appendChild(vid);
  const a = document.createElement('a');
  a.download = 'myvid.webm';
  a.href = vid.src;
  a.textContent = 'download the video';
  document.body.appendChild(a);
}



/*
function init() {

   const container = document.getElementById( 'container' );

   //

   camera = new THREE.PerspectiveCamera( 50, window.innerWidth / window.innerHeight, 1, 1000 );
   camera.position.set( 0, 0, 200 );

   //

   renderer = new THREE.WebGLRenderer( { antialias: true } );
   renderer.setPixelRatio( window.devicePixelRatio );
   renderer.setSize( window.innerWidth, window.innerHeight );
   container.appendChild( renderer.domElement );

   window.addEventListener( 'resize', onWindowResize );

   guiData = {
      currentURL: './public/croagh-removebg.svg',
      drawFillShapes: true,
      drawStrokes: true,
      fillShapesWireframe: false,
      strokesWireframe: false
   };

   loadSVG( guiData.currentURL );
}

function loadSVG( url ) {

   //

   scene = new THREE.Scene();
   scene.background = new THREE.Color( 0xb0b0b0 );

   //

   const helper = new THREE.GridHelper( 160, 10, 0x8d8d8d, 0xc1c1c1 );
   helper.rotation.x = Math.PI / 2;
   scene.add( helper );

   //

   const loader = new SVGLoader();

   loader.load( url, function ( data ) {

      const group = new THREE.Group();
      group.scale.multiplyScalar( 0.25 );
      group.position.x = - 70;
      group.position.y = 70;
      group.scale.y *= - 1;

      let renderOrder = 0;

      for ( const path of data.paths ) {

         const fillColor = path.userData.style.fill;

         if ( guiData.drawFillShapes && fillColor !== undefined && fillColor !== 'none' ) {

            const material = new THREE.MeshBasicMaterial( {
               color: new THREE.Color().setStyle( fillColor ),
               opacity: path.userData.style.fillOpacity,
               transparent: true,
               side: THREE.DoubleSide,
               depthWrite: false,
               wireframe: guiData.fillShapesWireframe
            } );

            const shapes = SVGLoader.createShapes( path );

            for ( const shape of shapes ) {

               const geometry = new THREE.ShapeGeometry( shape );
               const mesh = new THREE.Mesh( geometry, material );
               mesh.renderOrder = renderOrder ++;

               group.add( mesh );

            }

         }

         const strokeColor = path.userData.style.stroke;

         if ( guiData.drawStrokes && strokeColor !== undefined && strokeColor !== 'none' ) {

            const material = new THREE.MeshBasicMaterial( {
               color: new THREE.Color().setStyle( strokeColor ),
               opacity: path.userData.style.strokeOpacity,
               transparent: true,
               side: THREE.DoubleSide,
               depthWrite: false,
               wireframe: guiData.strokesWireframe
            } );

            for ( const subPath of path.subPaths ) {

               const geometry = SVGLoader.pointsToStroke( subPath.getPoints(), path.userData.style );

               if ( geometry ) {

                  const mesh = new THREE.Mesh( geometry, material );
                  mesh.renderOrder = renderOrder ++;

                  group.add( mesh );

               }

            }

         }

      }

      scene.add( group );

      render();

   } );

}

function onWindowResize() {

   camera.aspect = window.innerWidth / window.innerHeight;
   camera.updateProjectionMatrix();

   renderer.setSize( window.innerWidth, window.innerHeight );
   render();

}
*/

function animate() {
	requestAnimationFrame( animate );
   render();
}

function render() {
	renderer.clear();
   cube.rotation.x += 0.01;
   cube.rotation.y += 0.01;
	renderer.render( scene, camera );
}


if ( WebGL.isWebGLAvailable() ) {
	// Initiate function or other initializations here
	animate();
   startRecording();

} else {
	const warning = WebGL.getWebGLErrorMessage();
	document.getElementById( 'container' ).appendChild( warning );

}
