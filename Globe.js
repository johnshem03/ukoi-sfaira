import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class UkoiSfaira {
    constructor(containerElement, maskImageUrl) {
        this.container = containerElement;
        this.maskImageUrl = maskImageUrl;
        
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 12;

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);

        this.renderer.domElement.setAttribute('role', 'img');
        this.renderer.domElement.setAttribute('aria-label', 'Interactive 3D globe showing real-time tracking data');
        this.renderer.domElement.style.cursor = 'grab';

        this.container.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enablePan = false;      
        this.controls.minDistance = 6;        
        this.controls.maxDistance = 18;       
        this.controls.enableDamping = true;   
        this.controls.dampingFactor = 0.05;

        this.controls.addEventListener('start', () => {
            this.renderer.domElement.style.cursor = 'grabbing';
        });

        this.controls.addEventListener('end', () => {
            this.renderer.domElement.style.cursor = 'grab';
        });

        this.autoRotate = true;

        this.radius = 5;
        this.hexSize = 0.017;    
        this.maxPoints = 200000; 
        
        this.isDarkMode = false; 
        this.colors = {
            dark: { land: 0xffffff, ocean: 0x000000 },
            light: { land: 0x000000, ocean: 0xffffff }
        };

        window.addEventListener('resize', this.onWindowResize.bind(this));

        this.initGlobe();
        this.animate = this.animate.bind(this);
        this.animate();
    }

    async initGlobe() {
        const theme = this.isDarkMode ? this.colors.dark : this.colors.light;

        const coreGeometry = new THREE.SphereGeometry(this.radius - 0.01, 64, 64);
        
        this.coreMaterial = new THREE.MeshBasicMaterial({ color: theme.ocean });
        this.coreSphere = new THREE.Mesh(coreGeometry, this.coreMaterial);
        this.scene.add(this.coreSphere);

        const imageData = await this.getImageData();
        
        const geometry = new THREE.CylinderGeometry(this.hexSize, this.hexSize, 0.01, 6);
        geometry.rotateX(Math.PI / 2);
        
        const material = new THREE.MeshBasicMaterial({ color: theme.land });
        this.instancedMesh = new THREE.InstancedMesh(geometry, material, this.maxPoints);
        
        const dummy = new THREE.Object3D();
        let hexCount = 0;
        const phi = Math.PI * (3 - Math.sqrt(5)); 

        for (let i = 0; i < this.maxPoints; i++) {
            const y = 1 - (i / (this.maxPoints - 1)) * 2; 
            const radiusAtY = Math.sqrt(1 - y * y);
            const theta = phi * i;

            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;

            const u = 0.5 - (Math.atan2(z, x) / (2 * Math.PI));
            const v = 0.5 - (Math.asin(y) / Math.PI);

            let pixelX = Math.floor(u * imageData.width);
            let pixelY = Math.floor(v * imageData.height);
            
            pixelX = Math.max(0, Math.min(pixelX, imageData.width - 1));
            pixelY = Math.max(0, Math.min(pixelY, imageData.height - 1));
            
            const pixelIndex = (pixelY * imageData.width + pixelX) * 4;
            const brightness = imageData.data[pixelIndex];

            if (brightness < 128) {
                dummy.position.set(x * this.radius, y * this.radius, z * this.radius);
                dummy.lookAt(0, 0, 0); 
                dummy.updateMatrix();
                this.instancedMesh.setMatrixAt(hexCount, dummy.matrix);
                hexCount++;
            }
        }

        this.instancedMesh.count = hexCount;
        this.scene.add(this.instancedMesh);
    }

    getImageData() {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = this.maskImageUrl;
            img.crossOrigin = "Anonymous";
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(img, 0, 0);
                resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
            };
        });
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        const theme = this.isDarkMode ? this.colors.dark : this.colors.light;
        
        if (this.instancedMesh) this.instancedMesh.material.color.setHex(theme.land);
        if (this.coreSphere) this.coreMaterial.color.setHex(theme.ocean);
    }

    toggleRotation() {
        this.autoRotate = !this.autoRotate;
    }

    animate() {
        requestAnimationFrame(this.animate);
        
        this.controls.update();
        
        if (this.autoRotate) {
            if (this.instancedMesh) this.instancedMesh.rotation.y += 0.0015; 
            if (this.coreSphere) this.coreSphere.rotation.y += 0.0015;
            if (this.markersContainer) this.markersContainer.rotation.y += 0.0015;
        }

        if (this.markers && this.markers.length > 0) {
            this.markers.forEach(markerData => {
                markerData.time += 0.03; 
                const scale = 1 + (Math.sin(markerData.time) * 0.5 + 0.5) * 2.5; 
                markerData.aura.scale.set(scale, scale, 1);
                markerData.aura.material.opacity = 0.8 - (Math.sin(markerData.time) * 0.5 + 0.5) * 0.8;
            });
        }

        this.renderer.render(this.scene, this.camera);
    }

    addMarker(lat, lon, colorHex = 0xff4444) {
        if (!this.markersContainer) {
            this.markersContainer = new THREE.Group();
            this.scene.add(this.markersContainer);
        }

        const latRad = lat * (Math.PI / 180);
        const lonRad = -lon * (Math.PI / 180); 

        const x = Math.cos(latRad) * Math.cos(lonRad) * this.radius;
        const y = Math.sin(latRad) * this.radius;
        const z = Math.cos(latRad) * Math.sin(lonRad) * this.radius;

        const markerGroup = new THREE.Group();
        markerGroup.position.set(x, y, z);
        markerGroup.lookAt(0, 0, 0); 
        markerGroup.translateZ(-0.1); 

        const coreGeometry = new THREE.CylinderGeometry(0.015, 0.015, 0.2, 6);
        coreGeometry.rotateX(Math.PI / 2); 
        const coreMaterial = new THREE.MeshBasicMaterial({ 
            color: colorHex,
            transparent: true,
            opacity: 1.0 
        });
        const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
        markerGroup.add(coreMesh);

        const auraGeometry = new THREE.CylinderGeometry(0.015, 0.015, 0.2, 6);
        auraGeometry.rotateX(Math.PI / 2); 
        const auraMaterial = new THREE.MeshBasicMaterial({ 
            color: colorHex,
            transparent: true,
            opacity: 0.8,
            depthWrite: false 
        });
        const auraMesh = new THREE.Mesh(auraGeometry, auraMaterial);
        markerGroup.add(auraMesh);

        this.markersContainer.add(markerGroup);
        
        if (!this.markers) this.markers = [];
        this.markers.push({
            group: markerGroup,
            core: coreMesh,
            aura: auraMesh,
            time: Math.random() * Math.PI * 2 
        });
        
        return markerGroup;
    }

    clearMarkers() {
        if (this.markersContainer) {
            while (this.markersContainer.children.length > 0) {
                const child = this.markersContainer.children[0];
                this.markersContainer.remove(child);
                
                if (child.geometry) child.geometry.dispose();
                if (child.material) child.material.dispose();
            }
        }
        this.markers = [];
    }

    loadTrackingData(dataArray) {
        this.clearMarkers();
        dataArray.forEach(asset => {
            this.addMarker(asset.lat, asset.lon, asset.colorHex);
        });
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}