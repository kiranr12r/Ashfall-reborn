import * as THREE from "three";

export class SceneManager {
    public scene: THREE.Scene;

    constructor() {
        this.scene = new THREE.Scene();

        this.scene.background = new THREE.Color(0x87ceeb);

        const ambient = new THREE.AmbientLight(0xffffff, 2);
        this.scene.add(ambient);

        const sun = new THREE.DirectionalLight(0xffffff, 4);

        sun.position.set(10, 20, 10);

        sun.castShadow = true;

        this.scene.add(sun);
    }
}