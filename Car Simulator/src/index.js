import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { GameEngine } from './core/GameEngine.js';
import { CarManager } from './core/CarManager.js';
import { UIManager } from './core/UIManager.js';
import { NetworkManager } from './core/NetworkManager.js';
import { SaveManager } from './core/SaveManager.js';
import { PhysicsEngine } from './core/PhysicsEngine.js';
import { RaceManager } from './core/RaceManager.js';
import { AuctionManager } from './core/AuctionManager.js';

class CarGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: this.canvas, 
            antialias: true,
            alpha: true
        });
        
        this.clock = new THREE.Clock();
        this.isGameRunning = false;
        this.currentPlayer = null;
        this.gameState = {
            cars: new Map(),
            players: new Map(),
            auctions: new Map(),
            races: new Map()
        };

        this.init();
    }

    async init() {
        try {
            this.setupRenderer();
            this.setupScene();
            this.setupLighting();
            this.setupControls();
            this.setupPostProcessing();
            
            // Initialize core systems
            this.networkManager = new NetworkManager();
            this.carManager = new CarManager(this.scene);
            this.uiManager = new UIManager();
            this.saveManager = new SaveManager();
            this.physicsEngine = new PhysicsEngine();
            this.raceManager = new RaceManager(this.scene);
            this.auctionManager = new AuctionManager();
            
            // Load game assets
            await this.loadAssets();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Hide loading screen
            document.getElementById('loadingScreen').classList.add('hidden');
            
            // Start game loop
            this.startGameLoop();
            
            console.log('Game initialized successfully!');
        } catch (error) {
            console.error('Failed to initialize game:', error);
            this.showError('Failed to load game. Please refresh the page.');
        }
    }

    setupRenderer() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;
    }

    setupScene() {
        // Set background
        this.scene.background = new THREE.Color(0x87CEEB);
        
        // Add fog for atmosphere
        this.scene.fog = new THREE.Fog(0x87CEEB, 50, 200);
        
        // Create ground
        const groundGeometry = new THREE.PlaneGeometry(200, 200);
        const groundMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x4a4a4a,
            transparent: true,
            opacity: 0.8
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Create showroom environment
        this.createShowroomEnvironment();
    }

    createShowroomEnvironment() {
        // Create showroom building
        const showroomGeometry = new THREE.BoxGeometry(50, 20, 30);
        const showroomMaterial = new THREE.MeshLambertMaterial({ 
            color: 0xffffff,
            transparent: true,
            opacity: 0.9
        });
        const showroom = new THREE.Mesh(showroomGeometry, showroomMaterial);
        showroom.position.set(0, 10, 0);
        showroom.castShadow = true;
        showroom.receiveShadow = true;
        this.scene.add(showroom);

        // Create display platforms
        for (let i = 0; i < 6; i++) {
            const platformGeometry = new THREE.CylinderGeometry(3, 3, 0.5, 16);
            const platformMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
            const platform = new THREE.Mesh(platformGeometry, platformMaterial);
            
            const angle = (i / 6) * Math.PI * 2;
            platform.position.set(
                Math.cos(angle) * 15,
                0.25,
                Math.sin(angle) * 15
            );
            platform.castShadow = true;
            platform.receiveShadow = true;
            this.scene.add(platform);
        }

        // Add decorative elements
        this.addDecorativeElements();
    }

    addDecorativeElements() {
        // Add some trees around the showroom
        for (let i = 0; i < 8; i++) {
            const tree = this.createTree();
            const angle = (i / 8) * Math.PI * 2;
            tree.position.set(
                Math.cos(angle) * 40,
                0,
                Math.sin(angle) * 40
            );
            this.scene.add(tree);
        }

        // Add lighting poles
        for (let i = 0; i < 4; i++) {
            const pole = this.createLightPole();
            const angle = (i / 4) * Math.PI * 2;
            pole.position.set(
                Math.cos(angle) * 25,
                0,
                Math.sin(angle) * 25
            );
            this.scene.add(pole);
        }
    }

    createTree() {
        const tree = new THREE.Group();
        
        // Trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.8, 4, 8);
        const trunkMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = 2;
        trunk.castShadow = true;
        tree.add(trunk);
        
        // Leaves
        const leavesGeometry = new THREE.SphereGeometry(3, 8, 6);
        const leavesMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
        const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
        leaves.position.y = 5;
        leaves.castShadow = true;
        tree.add(leaves);
        
        return tree;
    }

    createLightPole() {
        const pole = new THREE.Group();
        
        // Pole
        const poleGeometry = new THREE.CylinderGeometry(0.2, 0.3, 8, 8);
        const poleMaterial = new THREE.MeshLambertMaterial({ color: 0x666666 });
        const poleMesh = new THREE.Mesh(poleGeometry, poleMaterial);
        poleMesh.position.y = 4;
        poleMesh.castShadow = true;
        pole.add(poleMesh);
        
        // Light
        const lightGeometry = new THREE.SphereGeometry(0.5, 8, 6);
        const lightMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffaa,
            emissive: 0xffffaa,
            emissiveIntensity: 0.5
        });
        const lightMesh = new THREE.Mesh(lightGeometry, lightMaterial);
        lightMesh.position.y = 8;
        pole.add(lightMesh);
        
        // Add actual light
        const light = new THREE.PointLight(0xffffaa, 1, 20);
        light.position.y = 8;
        light.castShadow = true;
        light.shadow.mapSize.width = 1024;
        light.shadow.mapSize.height = 1024;
        pole.add(light);
        
        return pole;
    }

    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // Main directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(50, 50, 25);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 200;
        directionalLight.shadow.camera.left = -50;
        directionalLight.shadow.camera.right = 50;
        directionalLight.shadow.camera.top = 50;
        directionalLight.shadow.camera.bottom = -50;
        this.scene.add(directionalLight);

        // Fill light
        const fillLight = new THREE.DirectionalLight(0x87CEEB, 0.3);
        fillLight.position.set(-50, 30, -25);
        this.scene.add(fillLight);

        // Rim light
        const rimLight = new THREE.DirectionalLight(0xff6b6b, 0.2);
        rimLight.position.set(0, 20, -50);
        this.scene.add(rimLight);
    }

    setupControls() {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.enableZoom = true;
        this.controls.enablePan = true;
        this.controls.maxPolarAngle = Math.PI / 2;
        this.controls.minDistance = 5;
        this.controls.maxDistance = 100;
        
        // Set initial camera position
        this.camera.position.set(20, 15, 20);
        this.controls.target.set(0, 0, 0);
    }

    setupPostProcessing() {
        this.composer = new EffectComposer(this.renderer);
        
        const renderPass = new RenderPass(this.scene, this.camera);
        this.composer.addPass(renderPass);
        
        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            1.5, // strength
            0.4, // radius
            0.85 // threshold
        );
        this.composer.addPass(bloomPass);
    }

    async loadAssets() {
        const loader = new GLTFLoader();
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
        loader.setDRACOLoader(dracoLoader);

        // Load car models (placeholder for now - will be replaced with actual models)
        console.log('Loading car models...');
        
        // For now, create placeholder car models
        await this.createPlaceholderCars();
        
        console.log('Assets loaded successfully!');
    }

    async createPlaceholderCars() {
        // Create placeholder car models for different categories
        const carCategories = ['sports', 'luxury', 'supercars', 'normal'];
        
        for (let i = 0; i < carCategories.length; i++) {
            const category = carCategories[i];
            const car = this.createPlaceholderCar(category, i);
            
            // Position cars on display platforms
            const angle = (i / carCategories.length) * Math.PI * 2;
            car.position.set(
                Math.cos(angle) * 15,
                1,
                Math.sin(angle) * 15
            );
            
            this.scene.add(car);
        }
    }

    createPlaceholderCar(category, index) {
        const car = new THREE.Group();
        
        // Car body
        const bodyGeometry = new THREE.BoxGeometry(4, 1.5, 2);
        let bodyColor;
        
        switch (category) {
            case 'sports':
                bodyColor = 0xff0000; // Red
                break;
            case 'luxury':
                bodyColor = 0x000000; // Black
                break;
            case 'supercars':
                bodyColor = 0x0000ff; // Blue
                break;
            default:
                bodyColor = 0x808080; // Gray
        }
        
        const bodyMaterial = new THREE.MeshLambertMaterial({ 
            color: bodyColor,
            metalness: 0.8,
            roughness: 0.2
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        car.add(body);
        
        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 8);
        const wheelMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
        
        const wheelPositions = [
            { x: 1.2, y: -0.5, z: 0.8 },
            { x: -1.2, y: -0.5, z: 0.8 },
            { x: 1.2, y: -0.5, z: -0.8 },
            { x: -1.2, y: -0.5, z: -0.8 }
        ];
        
        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.position.set(pos.x, pos.y, pos.z);
            wheel.rotation.z = Math.PI / 2;
            wheel.castShadow = true;
            car.add(wheel);
        });
        
        // Add some details
        const detailGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
        const detailMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        
        // Headlights
        const headlight1 = new THREE.Mesh(detailGeometry, detailMaterial);
        headlight1.position.set(2, 0.2, 0.5);
        car.add(headlight1);
        
        const headlight2 = new THREE.Mesh(detailGeometry, detailMaterial);
        headlight2.position.set(2, 0.2, -0.5);
        car.add(headlight2);
        
        // Store car data
        car.userData = {
            category: category,
            index: index,
            isPlaceholder: true
        };
        
        return car;
    }

    setupEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // UI event listeners
        this.setupUIEventListeners();
        
        // Keyboard controls
        this.setupKeyboardControls();
        
        // Network events
        this.setupNetworkEvents();
    }

    setupUIEventListeners() {
        // Main menu buttons
        document.getElementById('startGameBtn').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('loadGameBtn').addEventListener('click', () => {
            this.loadGame();
        });
        
        // Navigation buttons
        document.getElementById('showroomBtn').addEventListener('click', () => {
            this.uiManager.togglePanel('carShowroom');
        });
        
        document.getElementById('auctionBtn').addEventListener('click', () => {
            this.uiManager.togglePanel('auctionHouse');
        });
        
        document.getElementById('raceBtn').addEventListener('click', () => {
            this.uiManager.togglePanel('racePanel');
        });
        
        document.getElementById('garageBtn').addEventListener('click', () => {
            this.uiManager.togglePanel('garage');
        });
    }

    setupKeyboardControls() {
        this.keys = {};
        
        document.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
        });
        
        document.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });
    }

    setupNetworkEvents() {
        // This will be handled by NetworkManager
        console.log('Network events will be set up by NetworkManager');
    }

    startGame() {
        const playerName = prompt('Enter your player name:') || 'Player';
        this.networkManager.connect(playerName);
        document.getElementById('mainMenu').classList.add('hidden');
        this.isGameRunning = true;
    }

    loadGame() {
        this.saveManager.loadGame().then((saveData) => {
            if (saveData) {
                this.currentPlayer = saveData.player;
                this.updatePlayerUI();
                this.startGame();
            } else {
                alert('No save game found!');
            }
        });
    }

    updatePlayerUI() {
        if (this.currentPlayer) {
            document.getElementById('playerName').textContent = this.currentPlayer.name;
            document.getElementById('playerMoney').textContent = `$${this.currentPlayer.money.toLocaleString()}`;
            document.getElementById('playerLevel').textContent = this.currentPlayer.level;
            document.getElementById('playerCars').textContent = this.currentPlayer.cars.length;
        }
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.composer.setSize(window.innerWidth, window.innerHeight);
    }

    startGameLoop() {
        const animate = () => {
            requestAnimationFrame(animate);
            
            const deltaTime = this.clock.getDelta();
            
            // Update controls
            this.controls.update();
            
            // Update game systems
            if (this.isGameRunning) {
                this.update(deltaTime);
            }
            
            // Render
            this.render();
        };
        
        animate();
    }

    update(deltaTime) {
        // Update physics
        this.physicsEngine.update(deltaTime);
        
        // Update car manager
        this.carManager.update(deltaTime);
        
        // Update race manager
        this.raceManager.update(deltaTime);
        
        // Update network manager
        this.networkManager.update(deltaTime);
    }

    render() {
        // Use post-processing for better visuals
        this.composer.render();
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 0, 0, 0.9);
            color: white;
            padding: 20px;
            border-radius: 10px;
            z-index: 10000;
            text-align: center;
        `;
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            document.body.removeChild(errorDiv);
        }, 5000);
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new CarGame();
});
