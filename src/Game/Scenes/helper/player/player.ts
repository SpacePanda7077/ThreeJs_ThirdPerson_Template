import {
  AnimationClip,
  AnimationMixer,
  BoxGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  type Object3DEventMap,
  type Scene,
} from "three";
import { GLTFLoader } from "three/examples/jsm/Addons.js";
import type { MasterScene } from "../../scene/MasterScene";

export class Player {
  scene: MasterScene;
  cube!: Mesh;
  animation_mixer: any;
  model!: Group<Object3DEventMap>;
  clips!: AnimationClip[];
  yaw!: Object3D<Object3DEventMap>;
  pitch!: Object3D<Object3DEventMap>;
  yawX: number;
  pitchY: number;
  player!: Object3D<Object3DEventMap>;
  constructor(scene: MasterScene) {
    this.scene = scene;
    this.animation_mixer;
    this.yawX = 0;
    this.pitchY = 0;
  }
  async create_player() {
    // Implementation for creating a player
    this.player = new Object3D();
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync("assets/player/player.glb");
    this.model = gltf.scene;
    this.model.rotation.y = Math.PI;
    this.model.traverse((obj: any) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    this.yaw = new Object3D();
    this.yaw.position.set(0, 1.5, 0);
    this.pitch = new Object3D();
    this.yaw.add(this.pitch);
    this.pitch.add(this.scene.camera);
    this.scene.camera.position.set(0.5, 0, 3);

    this.player.add(this.yaw);
    console.log(this.yaw.position);

    this.animation_mixer = new AnimationMixer(this.model);
    this.clips = gltf.animations;
    const clip = AnimationClip.findByName(this.clips, "run");
    if (clip) {
      const action = this.animation_mixer.clipAction(clip);
      action.play();
    }
    this.player.add(this.model);
    this.scene.scene.add(this.player);
    console.log(this.model.rotation);
    this.aim();
  }

  update(delta: number) {
    //this.model.rotation.y += delta;
    //this.model.position.z += 0.1;
    //this.scene.camera.rotation.y = this.model.rotation.y + Math.PI;
    if (this.animation_mixer) {
      this.animation_mixer.update(delta);
    }
  }

  aim() {
    document.addEventListener("mousemove", (event) => {
      this.yawX -= event.movementX * 0.002; // horizontal
      this.pitchY -= event.movementY * 0.002; // vertical

      // Clamp pitch so camera doesn't flip
      this.pitchY = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, this.pitchY));

      // Apply to yaw/pitch objects

      this.player.rotation.y = this.yawX;
      this.pitch.rotation.x = this.pitchY;
    });
  }
}
