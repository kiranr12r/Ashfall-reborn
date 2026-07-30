import * as THREE from "three";

export class AnimationController {

    private mixer: THREE.AnimationMixer;

    private actions = new Map<string, THREE.AnimationAction>();

    private current?: THREE.AnimationAction;

    constructor(model: THREE.Object3D) {

        this.mixer = new THREE.AnimationMixer(model);

    }

    public update(delta: number) {

        this.mixer.update(delta);

    }

    public addAnimation(name: string, clip: THREE.AnimationClip) {

        const action = this.mixer.clipAction(clip);

        action.enabled = true;

        this.actions.set(name, action);

    }

    public play(name: string, fade = 0.25) {

        const next = this.actions.get(name);

        if (!next) return;

        if (this.current === next) return;

        if (this.current) {

            this.current.fadeOut(fade);

        }

        next
            .reset()
            .fadeIn(fade)
            .play();

        this.current = next;

    }

    public stopAll() {

        this.actions.forEach(action => action.stop());

    }

}