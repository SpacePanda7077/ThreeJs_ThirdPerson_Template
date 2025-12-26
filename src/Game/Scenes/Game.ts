import {
  PerspectiveCamera,
  AmbientLight,
  BoxGeometry,
  MeshBasicMaterial,
  Mesh,
  DirectionalLight,
  MeshStandardMaterial,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MasterScene } from "./scene/MasterScene";
import { Player } from "./helper/player/player";

export class Game extends MasterScene {
  player!: Player;
  cube: any;
  controls!: OrbitControls;
  async create(): Promise<void> {
    console.log("created scene");
    this.camera = new PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );

    // this.camera.lookAt(0, 0, 0);
    this.scene.add(this.camera);
    this.light = new AmbientLight(0xffffff, 0.5);
    this.scene.add(this.light);

    const light2 = new DirectionalLight(0xffffff, 1);
    light2.position.set(5, 10, 7.5);
    light2.castShadow = true;
    light2.shadow.normalBias = 0.03;
    light2.shadow.mapSize.set(2048, 2048);
    light2.intensity = 2;
    this.scene.add(light2);

    const ground = new BoxGeometry(100, 1, 100);
    const matereal = new MeshStandardMaterial({ color: 0x00ff00 });
    const groundMesh = new Mesh(ground, matereal);
    groundMesh.receiveShadow = true;
    groundMesh.position.y = -1;
    this.scene.add(groundMesh);
    const ground2 = new BoxGeometry(2, 5, 2);
    const matereal2 = new MeshStandardMaterial({ color: 0xff0000 });
    const groundMesh2 = new Mesh(ground2, matereal2);

    groundMesh2.position.z = 5;
    this.scene.add(groundMesh2);

    // this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    // this.controls.target.set(0, 0, 0);

    this.player = new Player(this);
    await this.player.create_player();
  }
  update(dt: number) {
    this.player.update(dt);
  }
}
