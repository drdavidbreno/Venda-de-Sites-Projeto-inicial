import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/GLTFLoader.js';

const canvas = document.getElementById('entryModelCanvas');
const entryCover = document.getElementById('entryCover');

if (canvas) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        canvas
    });

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(2, 4, 5);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight(0xff5e00, 4.5, 8);
    orangeLight.position.set(-2.5, 1.5, 2.5);
    scene.add(orangeLight);

    const blueLight = new THREE.PointLight(0x00b2ff, 4, 8);
    blueLight.position.set(2.5, -0.5, 3);
    scene.add(blueLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const frontSpot = new THREE.SpotLight(0xffffff, 8, 8, Math.PI / 6, 0.35, 1.1);
    frontSpot.position.set(0, 0.9, 3.2);
    frontSpot.target.position.set(0, 0, 0);
    scene.add(frontSpot);
    scene.add(frontSpot.target);

    const logoGlow = new THREE.PointLight(0xffffff, 2.8, 4);
    logoGlow.position.set(0, 0.15, 1.6);
    scene.add(logoGlow);

    let model = null;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let targetRotationX = 0;
    let targetRotationY = -Math.PI / 2;

    function resizeRenderer() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (width === 0 || height === 0) return;

        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }

    function fitModelToView(object) {
        const box = new THREE.Box3().setFromObject(object);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxSize = Math.max(size.x, size.y, size.z);
        const scale = maxSize > 0 ? 1.95 / maxSize : 1;

        object.scale.setScalar(scale);
        object.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        camera.position.set(0, 0.05, 4.4);
        camera.lookAt(0, 0, 0);
    }

    canvas.addEventListener('click', (event) => {
        event.stopPropagation();
    });

    canvas.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();
        isDragging = true;
        lastPointerX = event.clientX;
        lastPointerY = event.clientY;
        canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener('pointermove', (event) => {
        if (!isDragging) return;

        const deltaX = event.clientX - lastPointerX;
        const deltaY = event.clientY - lastPointerY;

        targetRotationY += deltaX * 0.012;
        targetRotationX += deltaY * 0.008;
        targetRotationX = Math.max(-0.45, Math.min(0.45, targetRotationX));

        lastPointerX = event.clientX;
        lastPointerY = event.clientY;
    });

    function stopDragging(event) {
        isDragging = false;
        if (typeof event.pointerId === 'number' && canvas.hasPointerCapture(event.pointerId)) {
            canvas.releasePointerCapture(event.pointerId);
        }
    }

    canvas.addEventListener('pointerup', stopDragging);
    canvas.addEventListener('pointercancel', stopDragging);
    canvas.addEventListener('pointerleave', () => {
        isDragging = false;
    });

    const modelUrl = 'images/logositevendas.glb?v=9';

    new GLTFLoader().load(
        'images/logositevendas.glb?v=9',
        (gltf) => {
            const asset = gltf.scene;
            fitModelToView(asset);

            model = new THREE.Group();
            model.rotation.y = targetRotationY;
            model.add(asset);
            scene.add(model);
            if (entryCover) entryCover.classList.add('model-loaded');
        },
        undefined,
        (error) => {
            console.error('Nao foi possivel carregar o modelo de entrada:', error);
            if (entryCover) entryCover.classList.add('model-error');
        }
    );

    function animate() {
        resizeRenderer();

        if (model) {
            model.rotation.x += (targetRotationX - model.rotation.x) * 0.12;
            model.rotation.y += (targetRotationY - model.rotation.y) * 0.12;
        }

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }

    animate();
}
