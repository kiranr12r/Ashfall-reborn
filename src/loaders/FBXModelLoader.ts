import * as THREE from "three";
import { FBXLoader } from "three-stdlib";

export class FBXModelLoader {

    private loader = new FBXLoader();

    public load(path: string): Promise<THREE.Group> {

        return new Promise((resolve, reject) => {

            this.loader.load(

                path,

                (fbx) => {

                    fbx.traverse((child) => {

                        if (child instanceof THREE.Mesh) {

                            child.castShadow = true;
                            child.receiveShadow = true;

                        }

                    });

                    resolve(fbx);

                },

                undefined,

                reject

            );

        });

    }

}