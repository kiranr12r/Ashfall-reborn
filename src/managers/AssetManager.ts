import * as THREE from "three";
import { FBXModelLoader } from "../loaders/FBXModelLoader";

export class AssetManager {

    private loader = new FBXModelLoader();

    private cache = new Map<string, THREE.Group>();

    public async loadModel(path: string) {

        if (this.cache.has(path)) {

            return this.cache.get(path)!.clone();

        }

        const model = await this.loader.load(path);

        this.cache.set(path, model);

        return model.clone();

    }

}