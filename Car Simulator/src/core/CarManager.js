import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export class CarManager {
    constructor(scene) {
        this.scene = scene;
        this.cars = new Map();
        this.carModels = new Map();
        this.loader = new GLTFLoader();
        this.carDatabase = this.initializeCarDatabase();
        
        this.loadCarModels();
    }

    initializeCarDatabase() {
        return {
            sports: [
                {
                    id: 'ferrari-488',
                    name: 'Ferrari 488 GTB',
                    brand: 'Ferrari',
                    price: 250000,
                    topSpeed: 205,
                    acceleration: 3.0,
                    handling: 95,
                    rarity: 'legendary',
                    category: 'sports',
                    model: 'ferrari-488.glb',
                    description: 'A mid-engined sports car with exceptional performance and Italian styling.',
                    specs: {
                        engine: '3.9L V8 Twin Turbo',
                        power: '661 HP',
                        torque: '561 lb-ft',
                        weight: '1475 kg',
                        drivetrain: 'RWD'
                    }
                },
                {
                    id: 'lamborghini-huracan',
                    name: 'Lamborghini Huracán',
                    brand: 'Lamborghini',
                    price: 200000,
                    topSpeed: 201,
                    acceleration: 3.2,
                    handling: 92,
                    rarity: 'legendary',
                    category: 'sports',
                    model: 'lamborghini-huracan.glb',
                    description: 'A supercar that combines performance with everyday usability.',
                    specs: {
                        engine: '5.2L V10',
                        power: '602 HP',
                        torque: '413 lb-ft',
                        weight: '1422 kg',
                        drivetrain: 'AWD'
                    }
                },
                {
                    id: 'mclaren-720s',
                    name: 'McLaren 720S',
                    brand: 'McLaren',
                    price: 280000,
                    topSpeed: 212,
                    acceleration: 2.8,
                    handling: 98,
                    rarity: 'legendary',
                    category: 'sports',
                    model: 'mclaren-720s.glb',
                    description: 'A track-focused supercar with cutting-edge aerodynamics.',
                    specs: {
                        engine: '4.0L V8 Twin Turbo',
                        power: '710 HP',
                        torque: '568 lb-ft',
                        weight: '1283 kg',
                        drivetrain: 'RWD'
                    }
                }
            ],
            luxury: [
                {
                    id: 'rolls-royce-ghost',
                    name: 'Rolls-Royce Ghost',
                    brand: 'Rolls-Royce',
                    price: 300000,
                    topSpeed: 155,
                    acceleration: 4.8,
                    handling: 75,
                    rarity: 'legendary',
                    category: 'luxury',
                    model: 'rolls-royce-ghost.glb',
                    description: 'The epitome of luxury and refinement.',
                    specs: {
                        engine: '6.6L V12 Twin Turbo',
                        power: '563 HP',
                        torque: '627 lb-ft',
                        weight: '2495 kg',
                        drivetrain: 'RWD'
                    }
                },
                {
                    id: 'bentley-continental',
                    name: 'Bentley Continental GT',
                    brand: 'Bentley',
                    price: 200000,
                    topSpeed: 207,
                    acceleration: 3.6,
                    handling: 85,
                    rarity: 'epic',
                    category: 'luxury',
                    model: 'bentley-continental.glb',
                    description: 'A grand tourer that combines luxury with performance.',
                    specs: {
                        engine: '6.0L W12 Twin Turbo',
                        power: '626 HP',
                        torque: '664 lb-ft',
                        weight: '2244 kg',
                        drivetrain: 'AWD'
                    }
                }
            ],
            supercars: [
                {
                    id: 'bugatti-chiron',
                    name: 'Bugatti Chiron',
                    brand: 'Bugatti',
                    price: 3000000,
                    topSpeed: 261,
                    acceleration: 2.4,
                    handling: 100,
                    rarity: 'mythic',
                    category: 'supercars',
                    model: 'bugatti-chiron.glb',
                    description: 'The ultimate expression of automotive engineering.',
                    specs: {
                        engine: '8.0L W16 Quad Turbo',
                        power: '1479 HP',
                        torque: '1180 lb-ft',
                        weight: '1995 kg',
                        drivetrain: 'AWD'
                    }
                },
                {
                    id: 'koenigsegg-agera',
                    name: 'Koenigsegg Agera RS',
                    brand: 'Koenigsegg',
                    price: 2500000,
                    topSpeed: 278,
                    acceleration: 2.6,
                    handling: 99,
                    rarity: 'mythic',
                    category: 'supercars',
                    model: 'koenigsegg-agera.glb',
                    description: 'A hypercar that redefines the limits of performance.',
                    specs: {
                        engine: '5.0L V8 Twin Turbo',
                        power: '1160 HP',
                        torque: '944 lb-ft',
                        weight: '1395 kg',
                        drivetrain: 'RWD'
                    }
                }
            ],
            normal: [
                {
                    id: 'bmw-m3',
                    name: 'BMW M3',
                    brand: 'BMW',
                    price: 70000,
                    topSpeed: 180,
                    acceleration: 4.1,
                    handling: 88,
                    rarity: 'rare',
                    category: 'normal',
                    model: 'bmw-m3.glb',
                    description: 'A high-performance sedan with track-ready capabilities.',
                    specs: {
                        engine: '3.0L I6 Twin Turbo',
                        power: '473 HP',
                        torque: '406 lb-ft',
                        weight: '1730 kg',
                        drivetrain: 'RWD'
                    }
                },
                {
                    id: 'audi-rs6',
                    name: 'Audi RS6 Avant',
                    brand: 'Audi',
                    price: 110000,
                    topSpeed: 190,
                    acceleration: 3.6,
                    handling: 90,
                    rarity: 'epic',
                    category: 'normal',
                    model: 'audi-rs6.glb',
                    description: 'A high-performance wagon that combines practicality with speed.',
                    specs: {
                        engine: '4.0L V8 Twin Turbo',
                        power: '591 HP',
                        torque: '590 lb-ft',
                        weight: '2075 kg',
                        drivetrain: 'AWD'
                    }
                },
                {
                    id: 'mercedes-c63',
                    name: 'Mercedes-AMG C63 S',
                    brand: 'Mercedes-Benz',
                    price: 80000,
                    topSpeed: 180,
                    acceleration: 3.9,
                    handling: 87,
                    rarity: 'rare',
                    category: 'normal',
                    model: 'mercedes-c63.glb',
                    description: 'A powerful sedan with AMG performance and luxury.',
                    specs: {
                        engine: '4.0L V8 Twin Turbo',
                        power: '503 HP',
                        torque: '516 lb-ft',
                        weight: '1825 kg',
                        drivetrain: 'RWD'
                    }
                },
                {
                    id: 'honda-civic',
                    name: 'Honda Civic Type R',
                    brand: 'Honda',
                    price: 35000,
                    topSpeed: 169,
                    acceleration: 5.7,
                    handling: 85,
                    rarity: 'common',
                    category: 'normal',
                    model: 'honda-civic.glb',
                    description: 'A hot hatch that delivers exceptional value and performance.',
                    specs: {
                        engine: '2.0L I4 Turbo',
                        power: '306 HP',
                        torque: '295 lb-ft',
                        weight: '1420 kg',
                        drivetrain: 'FWD'
                    }
                },
                {
                    id: 'toyota-supra',
                    name: 'Toyota GR Supra',
                    brand: 'Toyota',
                    price: 50000,
                    topSpeed: 155,
                    acceleration: 4.1,
                    handling: 89,
                    rarity: 'rare',
                    category: 'normal',
                    model: 'toyota-supra.glb',
                    description: 'A sports car that brings back the legendary Supra name.',
                    specs: {
                        engine: '3.0L I6 Twin Turbo',
                        power: '382 HP',
                        torque: '368 lb-ft',
                        weight: '1541 kg',
                        drivetrain: 'RWD'
                    }
                }
            ]
        };
    }

    async loadCarModels() {
        // For now, create placeholder models
        // In a real implementation, you would load actual 3D models
        console.log('Loading car models...');
        
        // Create placeholder models for each car
        Object.values(this.carDatabase).flat().forEach(carData => {
            const model = this.createPlaceholderModel(carData);
            this.carModels.set(carData.id, model);
        });
        
        console.log('Car models loaded successfully!');
    }

    createPlaceholderModel(carData) {
        const car = new THREE.Group();
        
        // Car body with category-specific styling
        const bodyGeometry = new THREE.BoxGeometry(4, 1.5, 2);
        let bodyColor, bodyMaterial;
        
        switch (carData.category) {
            case 'sports':
                bodyColor = 0xff0000; // Red
                bodyMaterial = new THREE.MeshPhysicalMaterial({ 
                    color: bodyColor,
                    metalness: 0.9,
                    roughness: 0.1,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.1
                });
                break;
            case 'luxury':
                bodyColor = 0x000000; // Black
                bodyMaterial = new THREE.MeshPhysicalMaterial({ 
                    color: bodyColor,
                    metalness: 0.8,
                    roughness: 0.2,
                    clearcoat: 1.0
                });
                break;
            case 'supercars':
                bodyColor = 0x0000ff; // Blue
                bodyMaterial = new THREE.MeshPhysicalMaterial({ 
                    color: bodyColor,
                    metalness: 0.95,
                    roughness: 0.05,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.05
                });
                break;
            default:
                bodyColor = 0x808080; // Gray
                bodyMaterial = new THREE.MeshPhysicalMaterial({ 
                    color: bodyColor,
                    metalness: 0.7,
                    roughness: 0.3
                });
        }
        
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        car.add(body);
        
        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
        const wheelMaterial = new THREE.MeshPhysicalMaterial({ 
            color: 0x333333,
            metalness: 0.8,
            roughness: 0.2
        });
        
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
        
        // Headlights
        const headlightGeometry = new THREE.SphereGeometry(0.2, 8, 6);
        const headlightMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffff,
            emissive: 0xffffff,
            emissiveIntensity: 0.3
        });
        
        const headlight1 = new THREE.Mesh(headlightGeometry, headlightMaterial);
        headlight1.position.set(2, 0.2, 0.5);
        car.add(headlight1);
        
        const headlight2 = new THREE.Mesh(headlightGeometry, headlightMaterial);
        headlight2.position.set(2, 0.2, -0.5);
        car.add(headlight2);
        
        // Taillights
        const taillightGeometry = new THREE.SphereGeometry(0.15, 8, 6);
        const taillightMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xff0000,
            emissive: 0xff0000,
            emissiveIntensity: 0.2
        });
        
        const taillight1 = new THREE.Mesh(taillightGeometry, taillightMaterial);
        taillight1.position.set(-2, 0.2, 0.5);
        car.add(taillight1);
        
        const taillight2 = new THREE.Mesh(taillightGeometry, taillightMaterial);
        taillight2.position.set(-2, 0.2, -0.5);
        car.add(taillight2);
        
        // Store car data
        car.userData = {
            carData: carData,
            isPlaceholder: true
        };
        
        return car;
    }

    getCarData(carId) {
        return Object.values(this.carDatabase).flat().find(car => car.id === carId);
    }

    getAllCarData() {
        return this.carDatabase;
    }

    getCarModel(carId) {
        return this.carModels.get(carId);
    }

    createCarInstance(carId, position = new THREE.Vector3(0, 0, 0)) {
        const carData = this.getCarData(carId);
        const model = this.getCarModel(carId);
        
        if (!carData || !model) {
            console.error(`Car not found: ${carId}`);
            return null;
        }
        
        const carInstance = model.clone();
        carInstance.position.copy(position);
        carInstance.userData = {
            ...carInstance.userData,
            instanceId: this.generateInstanceId(),
            carData: carData,
            owner: null,
            isOwned: false
        };
        
        this.cars.set(carInstance.userData.instanceId, carInstance);
        this.scene.add(carInstance);
        
        return carInstance;
    }

    removeCarInstance(instanceId) {
        const car = this.cars.get(instanceId);
        if (car) {
            this.scene.remove(car);
            this.cars.delete(instanceId);
        }
    }

    updateCarInstance(instanceId, updates) {
        const car = this.cars.get(instanceId);
        if (car) {
            Object.assign(car.userData, updates);
        }
    }

    getCarInstance(instanceId) {
        return this.cars.get(instanceId);
    }

    getAllCarInstances() {
        return Array.from(this.cars.values());
    }

    // Car customization
    customizeCar(instanceId, customization) {
        const car = this.cars.get(instanceId);
        if (!car) return false;
        
        // Apply color changes
        if (customization.color) {
            car.traverse((child) => {
                if (child.isMesh && child.material) {
                    if (child.material.color) {
                        child.material.color.setHex(customization.color);
                    }
                }
            });
        }
        
        // Apply other customizations
        car.userData.customization = {
            ...car.userData.customization,
            ...customization
        };
        
        return true;
    }

    // Car performance calculations
    calculatePerformance(carData, customization = {}) {
        let performance = {
            topSpeed: carData.topSpeed,
            acceleration: carData.acceleration,
            handling: carData.handling
        };
        
        // Apply customization bonuses
        if (customization.engineUpgrade) {
            performance.topSpeed *= 1.1;
            performance.acceleration *= 0.9; // Better acceleration
        }
        
        if (customization.suspensionUpgrade) {
            performance.handling *= 1.15;
        }
        
        if (customization.aerodynamicsUpgrade) {
            performance.topSpeed *= 1.05;
            performance.handling *= 1.1;
        }
        
        return performance;
    }

    // Utility methods
    generateInstanceId() {
        return 'car_' + Math.random().toString(36).substr(2, 9);
    }

    formatCarSpecs(carData) {
        return {
            price: this.formatCurrency(carData.price),
            topSpeed: `${carData.topSpeed} mph`,
            acceleration: `${carData.acceleration}s 0-60`,
            handling: `${carData.handling}/100`,
            rarity: carData.rarity.toUpperCase()
        };
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    update(deltaTime) {
        // Update car animations, physics, etc.
        this.cars.forEach(car => {
            // Rotate wheels if car is moving
            if (car.userData.isMoving) {
                car.children.forEach(child => {
                    if (child.geometry && child.geometry.type === 'CylinderGeometry') {
                        child.rotation.x += deltaTime * 10;
                    }
                });
            }
        });
    }
}
